# ADR-001: Arquitetura do novo HuB Vivaz (saída do Lovable)

**Status:** Proposto
**Data:** 11/12/2026
**Decisores:** Diego Rodrigues (Vivaz)

## Contexto

O HuB Vivaz é o sistema central da agência: clientes, reuniões (atas), atividades, financeiro (Asaas), performance (Meta Ads, Odoo, Pipedrive, Reportei), trilhas/playbooks, ferramentas de cálculo e uma área do cliente. Hoje ele roda no Lovable:

- **Front:** Vite + React 18 + React Router (SPA), shadcn/ui, TanStack Query, TipTap, Recharts. ~230 arquivos, 33 rotas.
- **Back:** Lovable Cloud (Supabase gerenciado pelo Lovable, projeto `dxvgiodsfbdmifqynfog`). 56 tabelas, 82 migrations, 220 policies RLS, 14 edge functions (Deno), 4 buckets de storage.
- **Domínio:** `hub.vivazagencia.com.br` (publicado pelo Lovable).
- **Dados reais:** a Sétima é o único cliente ativo e concentra o histórico (39 reuniões, 94 atividades, ~8,4 mil linhas de insights Meta, 8 dashboards, integração Odoo/Pipedrive, 3 usuários vinculados).

Forças em jogo:

1. **Sem acesso direto ao banco.** No Lovable Cloud não há service role key, SQL editor nem connection string. O caminho oficial de saída é o export do banco (`.backup` do `pg_dump`, formato custom, inclui `auth.users` com hash de senha) + download manual do storage.
2. **Manter acessos e links.** Os usuários da Sétima precisam continuar entrando com a mesma senha, e os links compartilhados (`/reunioes/:slug`, `/atividades/:token`) e o domínio precisam continuar funcionando.
3. **Dívida técnica real**, encontrada na análise:
   - `meeting_sections` com **17.459 linhas para 52 reuniões**. Uma única reunião tem 10.506 cópias da seção `action_plan`: o autosave faz insert em vez de upsert.
   - Status de atividade sem padrão: 8 valores em texto livre (`pendente`, `concluido`, `finalizada`, `entregue`, `publicada`…), enquanto o dashboard filtra `status != 'done'`, um valor que não existe. Os contadores saem errados.
   - RLS permissiva: `meeting_minutes` pode ser lida anonimamente quando `share_token IS NOT NULL`, o que vale para todas. Tarefas de qualquer cliente com reunião compartilhada ficam visíveis a anônimos. `notifications` aceita INSERT de qualquer um. O bucket `meeting-minutes` é público.
   - Cadastro de usuário feito com `auth.signUp` no navegador, sem convite, reset de senha nem exclusão real. Já há usuários com cadastro incompleto: um usuário da Sétima criado hoje com papel `client` mas sem vínculo com o cliente, e outro sem papel nenhum.
   - Três versões do editor de reunião (v1, v2, v3) e de vários copilots e matrizes convivendo no código. Links quebrados no dashboard (`/atividades`, `/reunioes` sem token).
   - IA dependente do gateway do Lovable (`LOVABLE_API_KEY`, Gemini 2.5 Flash), que deixa de existir fora do Lovable.
4. **Stack-alvo já definida pelo Diego:** Claude Code, Supabase, GitHub (`agenciavivaz/Hub_vivaz`), Vercel.
5. **Time de uma pessoa.** A manutenção precisa ser simples, com um runtime principal e um único lugar para a lógica de servidor.

## Decisão

Reconstruir o HuB como **app Next.js (App Router) na Vercel, com Supabase próprio (região São Paulo) para Postgres, Auth e Storage, e toda a lógica de servidor em Route Handlers e Server Actions do Next.js.** Os dados vêm do export oficial do Lovable, restaurados em staging e migrados com scripts versionados, preservando UUIDs, slugs, tokens e hashes de senha.

Pontos da decisão:

| Tema | Decisão |
|---|---|
| Front | Next.js 15+ App Router, TypeScript strict, Tailwind + shadcn/ui re-tematizado com o design system Vivaz, TanStack Query só onde houver interação client-side pesada (kanban, editor) |
| Auth | Supabase Auth via `@supabase/ssr`, middleware protegendo `/(agencia)` e `/area-cliente`, papel no JWT via Custom Access Token Hook (`user_role` e `client_ids`) |
| Banco | Supabase novo em `sa-east-1`. Schema versionado em `supabase/migrations` (Supabase CLI). Tipos gerados com `supabase gen types` |
| Lógica de servidor | Route Handlers e Server Actions. Integrações (Asaas, Meta, Odoo, Pipedrive, Reportei, Resend, IA) em `lib/integrations/*`, chamadas só no servidor |
| Jobs | Vercel Cron (sync diário do Meta, refresh de caches de CRM) |
| Webhooks externos (Make) | `POST /api/webhooks/metrics` e `GET /api/public/clients` substituem `vivaz-webhook` e `vivaz-clients`, com o mesmo contrato de payload |
| Storage | Supabase Storage com os mesmos buckets e caminhos. `meeting-minutes` continua público só para imagens embutidas nas atas (nomes aleatórios, sem listagem). Anexos, notas fiscais, base de conhecimento e documentos de trilhas ficam privados, com URL assinada gerada no servidor |
| IA | Anthropic API (Claude) via Vercel AI SDK, substituindo o gateway do Lovable |
| Links públicos | `/reunioes/[slugOuToken]` e `/atividades/[slugOuToken]` renderizados no servidor com service role, só quando `public_share_enabled = true` |
| Domínio | `hub.vivazagencia.com.br` apontado para a Vercel no cutover. Mesmas rotas |

## Opções consideradas

### Opção A: Next.js + Supabase próprio + lógica no Next.js (escolhida)

| Dimensão | Avaliação |
|---|---|
| Complexidade | Média. Reescrita do front, mas um runtime só |
| Custo | Baixo. Vercel Hobby/Pro e Supabase Free/Pro (US$ 0 a 45/mês no volume atual) |
| Escalabilidade | Sobra para dezenas de clientes. O gargalo seria o sync do Meta, resolvido com cron por cliente |
| Familiaridade | Alta. Claude Code domina Next.js e Supabase, e é o mesmo stack dos outros projetos do Diego |

**Prós:** SSR para links públicos (Open Graph correto no WhatsApp), auth checada no servidor, segredos nunca no browser, um só deploy (Vercel) e um só lugar para logs, preview por PR.
**Contras:** reescrever as edge functions de Deno para Node (código pequeno e quase todo fetch). Funções longas precisam respeitar o `maxDuration` da Vercel.

### Opção B: manter a SPA Vite e redeployar as edge functions no Supabase novo

| Dimensão | Avaliação |
|---|---|
| Complexidade | Baixa no curto prazo |
| Custo | Igual |
| Escalabilidade | Igual |
| Familiaridade | Alta, porque o código já existe |

**Prós:** migração mais rápida (troca de env e redeploy).
**Contras:** carrega toda a dívida (três editores, status quebrados, RLS aberta). Auth só no client. Sem SSR nos links públicos. Dois runtimes (Vercel e Supabase Functions). Não cumpre o pedido de "melhorar significativamente".

### Opção C: Next.js, mantendo as edge functions do Supabase

| Dimensão | Avaliação |
|---|---|
| Complexidade | Média-alta, com dois runtimes e dois pipelines de deploy |
| Custo | Igual |
| Escalabilidade | Boa |
| Familiaridade | Média |

**Prós:** reaproveita o código Deno como está.
**Contras:** lógica espalhada em dois lugares, segredos duplicados, mais pontos de falha para uma pessoa manter.

## Análise de trade-offs

- **Velocidade × qualidade:** B entrega em dias, mas é migrar o problema. A custa algumas semanas a mais e resolve a dívida que hoje gera números errados para o cliente (contadores de atividades, seções duplicadas, telas lentas).
- **Um runtime × reaproveitamento:** C economiza a reescrita das funções, que são poucas e simples (proxy HTTP e upsert), em troca de complexidade operacional permanente. Para um time de uma pessoa, A ganha.
- **Preservar o schema × redesenhar:** a decisão é **preservar tabelas e IDs e corrigir por migrations incrementais** (dedupe, normalização de status, RLS), sem ETL para um schema novo. Isso mantém slugs, tokens e FKs intactos e reduz o risco de perder histórico da Sétima.

## Consequências

**Fica mais fácil:**
- Evoluir com Claude Code em um repositório próprio, com PRs, preview e rollback na Vercel.
- Dar acesso a clientes com convite por e-mail, reset de senha e vínculo a mais de um cliente.
- Confiar nos números: status normalizados e uma seção por reunião.
- Segurança: nada sensível exposto a anônimos, segredos só no servidor.

**Fica mais difícil:**
- O Lovable deixa de ser o editor do projeto. Mudanças passam a ser via código.
- O cutover exige uma janela curta de congelamento (sem edição no HuB antigo entre o export e a troca de DNS).
- Todos os usuários precisam fazer login de novo uma vez. A senha é a mesma, mas as sessões não migram.

**Revisitar:**
- Se o sync do Meta passar do tempo máximo da função, mover para fila (Supabase Queues ou Inngest).
- Reavaliar o Reportei: os embeds são iframes de terceiros e podem ser substituídos por dashboards nativos.
- Licenciar a fonte Good Times para produção (hoje o fallback é Orbitron).

## Ações

1. [ ] Criar o projeto Supabase `hub-vivaz` em `sa-east-1` e ligar o repositório `agenciavivaz/Hub_vivaz` à Vercel.
2. [ ] Fazer o export do banco no Lovable (More → Database → Manage → Settings → Export data) e baixar os 4 buckets em More → Storage.
3. [ ] Restaurar em Postgres 16 local (staging), rodar os scripts de limpeza e validar as contagens contra a origem.
4. [ ] Carregar o schema `public` e as linhas de `auth.users` e `auth.identities` no Supabase novo. Subir o storage com os mesmos caminhos.
5. [ ] Construir as fases F0 a F4 do PRD (MVP de cutover).
6. [ ] Cutover: congelar o Lovable, refazer o export final, migrar, trocar o DNS, atualizar Make, Resend, Meta e a URL do Auth.
7. [ ] Manter o Lovable publicado em modo leitura (URL `*.lovable.app`) por 14 dias como rollback.
