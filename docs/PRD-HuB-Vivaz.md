# PRD: HuB Vivaz 2.0

> Sistema central da Vivaz Agência: clientes, reuniões, atividades, financeiro, performance e trilhas, com visão da agência e visão do cliente.
> Reconstrução do app que hoje roda no Lovable ("Vivaz Hub Client Connect"), em Next.js + Supabase + Vercel.

| | |
|---|---|
| **Dono** | Diego Rodrigues |
| **Repositório** | `github.com/agenciavivaz/Hub_vivaz` |
| **Domínio** | `hub.vivazagencia.com.br` (mantido) |
| **Arquitetura** | ver `docs/ADR-001-arquitetura-hub-vivaz.md` |
| **Versão** | 1.0, 11/12/2026 |

---

## 1. Resumo

O HuB atual funciona, mas foi construído por camadas no Lovable: três versões do editor de reunião, status de atividade sem padrão, uma tabela com 17 mil linhas duplicadas, RLS que expõe atas a anônimos e cadastro de usuário frágil. O 2.0 **mantém tudo o que existe** (dados, usuários, senhas, links e domínio), **corrige a base** e **redesenha a experiência** com o design system da Vivaz. A prioridade é a Sétima, único cliente ativo e dona de quase todo o histórico.

## 2. Objetivos e não-objetivos

### Objetivos
1. **Zero perda de histórico:** todas as linhas das 56 tabelas migradas (exceto duplicatas comprovadas), com os mesmos UUIDs, slugs e tokens.
2. **Acessos preservados:** usuários entram com a mesma senha. Só precisam logar de novo uma vez.
3. **Links e domínio preservados:** `hub.vivazagencia.com.br`, `/reunioes/:slug|token`, `/atividades/:token`, `/area-cliente/*` e `/clientes/:id` continuam abrindo.
4. **Números confiáveis:** contadores, saúde da carteira e status batem com a realidade.
5. **UX muito melhor:** navegação por cliente, cockpit da agência, editor de reunião único, ações em um clique (reunião → plano de ação → atividades → cliente aprova).
6. **Seguro por padrão:** RLS fechada, segredos só no servidor, convite de usuário pelo servidor.

### Não-objetivos (nesta versão)
- App mobile nativo (o web precisa ser responsivo).
- Multi-agência / white-label.
- Substituir o CRM do cliente (Odoo/Pipedrive continuam fonte da verdade do funil).
- Emissão de nota fiscal (só upload e consulta).

## 3. Diagnóstico do sistema atual

### 3.1 Inventário funcional (o que existe hoje)

| Área | Rotas atuais | O que faz |
|---|---|---|
| Landing + login | `/`, `/auth` | Tela de entrada e login com e-mail e senha; redireciona por papel |
| Dashboard agência | `/dashboard` | Saudação, 4 KPIs, tarefas pendentes, clientes recentes, saúde da carteira, próximas reuniões |
| Clientes | `/clientes`, `/clientes/:id` | Lista e cadastro (CNPJ, segmento, fee, contato, canais). Detalhe com 8 abas: Visão Geral, Atividades, Reuniões, Dashboards, Performance, Trilhas, Financeiro, IA |
| Reuniões | `/clientes/:clientId/reunioes/:meetingId` | Editor de ata em 3 versões (v1 HTML livre, v2 seções, v3 estruturado: resumo executivo, KPIs, canais, diagnóstico, retrovisor, experimentos, plano de ação, aprovações). Modo apresentação. Compartilhamento por link |
| Atividades | aba do cliente | Lista, kanban e calendário. Categorias (Meta Ads, Google Ads, Criativo, LP, Ajuste, SEO, E-mail, Conteúdo, Outros), cada uma com status próprios. Briefing rico, comentários, link público |
| Performance | aba do cliente / área do cliente | Meta Ads (sync diário de insights por campanha, KPIs, tendência, funil de mídia), funil Odoo (Sétima), funil Pipedrive, relatórios das ferramentas |
| Dashboards | aba do cliente | Embeds (Reportei, Pipedrive Insights, Analytics) via URL ou iframe |
| Financeiro | `/financeiro` + aba | Asaas: clientes, assinaturas, cobranças (criar e editar), vínculo cliente↔Asaas, upload de NF |
| Trilhas e Processos | `/educacao` | Biblioteca (vídeos, docs, links por categoria e tag) e Playbook SDR (etapas, templates, objeções, cadência, glossário) |
| Ferramentas | `/ferramentas/*` | Projeção de faturamento, Matriz Inside Sales, Matriz E-commerce, Matriz Performance Pro, Precificação Mercado Livre, Precificação de Produto, DRE Projetado. Salvam diagnósticos por cliente |
| Usuários | `/usuarios` | Criar (signUp no browser), editar papel, vincular a um cliente, "excluir" (só perfil) |
| Notificações | `/notificacoes` + sino | In-app + e-mail (Resend). Preferências por tipo |
| Área do cliente | `/area-cliente/*` | Visão geral, reuniões, atividades, performance, dashboards, trilhas, Vivaz AI ("em breve") |
| Público | `/reunioes/:token`, `/atividades/:token` | Ata e atividade abertas sem login |
| Integrações | edge functions | `asaas-api`, `meta-sync-insights`, `odoo-proxy`, `pipedrive-proxy`, `pipedrive-data`, `reportei-data`, `send-notification-email`, `vivaz-ai-chat`, `parse-document`, 3× `inside-sales-copilot*`, `vivaz-webhook` e `vivaz-clients` (chamados pelo Make) |

### 3.2 Dados (snapshot de 11/12/2026)

| Cliente | Status | Fee | Reuniões | Atividades | Insights Meta | Dashboards | Usuários |
|---|---|---|---|---|---|---|---|
| **Sétima** | ativo | R$ 9.000 | 39 | 94 | 8.452 | 8 | 3 vinculados |
| Barbarela Joias | ativo (teste) | R$ 2.500 | 13 | 17 | 1.075 | 0 | 2 |
| Plenie, Green UP, Delta Global, Baglione, Historicar | ativos no cadastro, sem uso | — | 0 | 0 | 0 | 0 | 0 |

- **Auth:** 11 usuários, todos por e-mail e senha. 1 admin, 1 colaboradora, 7 com papel `client`, 2 sem papel.
- **Storage:** `meeting-minutes` (129 arquivos, 28 MB, público), `ai-knowledge-files` (14, 8,7 MB), `edu-documents` (1, 7,4 MB), `invoices` (1, 89 kB).
- **Extensões:** `vector`, `pgcrypto`, `uuid-ossp`, `supabase_vault`.

### 3.3 Problemas encontrados (e como o 2.0 resolve)

| # | Problema | Evidência | Correção no 2.0 |
|---|---|---|---|
| P1 | Autosave duplica seções da ata | 17.459 linhas em `meeting_sections` para 52 atas. Uma reunião tem 10.506 cópias de `action_plan` | Dedupe (mantém a mais recente por `meeting_id + section_key`), `UNIQUE (meeting_id, section_key)` e upsert com debounce |
| P2 | Status de atividade sem padrão | 8 valores em texto. O dashboard filtra `!= 'done'`, que não existe | `status_group` padronizado + `stage` por categoria (seção 6.3) |
| P3 | Atas legíveis por anônimos | Policy `share_token IS NOT NULL` | Página pública renderizada no servidor e liberada só se `public_share_enabled` |
| P4 | Tarefas e perfis expostos via "reunião compartilhada" | Policies públicas em `tasks` e `profiles` | Removidas. A página pública recebe os dados prontos do servidor |
| P5 | `notifications` aceita INSERT de qualquer um | `WITH CHECK (true)` | Inserção só pelo servidor (service role) ou por trigger |
| P6 | Cadastro de usuário frágil | `signUp` no browser, sem convite, sem reset, sem exclusão real. Usuários sem papel ou sem vínculo | Convite por e-mail via Admin API, reset de senha, desativar e excluir de verdade, vínculo a N clientes |
| P7 | Três editores de reunião | v1 (16 atas), v2 (6), v3 (30) | Um editor (v3 evoluído). v1 e v2 abrem em visualizador legado, com botão "converter" |
| P8 | Links quebrados e contadores errados no dashboard | Botões para `/atividades` e `/reunioes` sem rota. Saúde da carteira baseada só no status do cadastro | Cockpit novo com score de saúde real (seção 7.1) |
| P9 | IA presa ao Lovable | `LOVABLE_API_KEY` + Gemini via `ai.gateway.lovable.dev` | Anthropic API via AI SDK |
| P10 | Slugs de cliente vazios | `clients.slug` nulo em todos | Backfill (`setima`, `barbarela-joias`…). UUID continua aceito, com redirect 308 para o slug |
| P11 | Segredos de integração em colunas de texto | `api_key_encrypted`, `token_ciphertext` | Supabase Vault (ou variáveis de ambiente) e leitura só no servidor |
| P12 | Código duplicado em ferramentas | Copilot v1/v2/BR2025, ActionPlan v1/v2/BR2025, Matriz Performance Pro v1/v2 | Mantém só a versão em uso na rota atual. Cálculos portados com testes |

## 4. Usuários e permissões

| Papel | Quem | Pode |
|---|---|---|
| `admin` | Diego | Tudo, incluindo Usuários, Configurações, Integrações e Financeiro global |
| `collaborator` | Time Vivaz (ex.: Amanda) | Clientes, reuniões, atividades, performance, trilhas e ferramentas. Não gerencia usuários nem integrações. Financeiro em modo leitura (configurável) |
| `client` | Pessoas do cliente (ex.: Sávio, Timm, M. Carvalhana, da Sétima) | Só o(s) cliente(s) vinculados: ver atas publicadas, atividades (comentar, aprovar, solicitar), performance, dashboards, trilhas, financeiro próprio |
| anônimo | Quem recebe um link | Ver uma ata ou atividade cujo compartilhamento está ligado, sem nenhum outro dado |

Regras:
- Papel único por usuário em `user_roles`. A coluna `profiles.role` é descontinuada.
- Um usuário `client` pode estar vinculado a **vários** clientes (`client_users`). Com mais de um, aparece um seletor de empresa no topo.
- O papel e os `client_ids` entram no JWT (Custom Access Token Hook), para que middleware e RLS não consultem tabelas a cada request.

## 5. Arquitetura (resumo do ADR-001)

```mermaid
flowchart LR
  subgraph Vercel
    A[Next.js App Router<br/>RSC + Server Actions] --> B[Route Handlers /api]
    C[Vercel Cron] --> B
  end
  U[Agência / Cliente] -->|hub.vivazagencia.com.br| A
  P[Link público] --> A
  A <-->|@supabase/ssr| S[(Supabase sa-east-1<br/>Postgres + Auth + Storage + Vault)]
  B <--> S
  B --> M[Meta Graph API]
  B --> O[Odoo XML-RPC]
  B --> PD[Pipedrive API]
  B --> AS[Asaas API]
  B --> R[Reportei API]
  B --> RS[Resend]
  B --> AI[Anthropic API]
  MK[Make.com] -->|webhook| B
```

### 5.1 Stack
- **Next.js 15+** (App Router, TypeScript strict, Server Components por padrão)
- **Supabase:** Postgres 15+, Auth, Storage, Vault, Realtime (sino de notificações)
- **UI:** Tailwind CSS + shadcn/ui re-tematizado (seção 8), lucide-react, Recharts, TipTap (editor), dnd-kit (kanban), cmdk (busca global), sonner (toasts)
- **Forms e validação:** react-hook-form + zod (os mesmos schemas validam as Server Actions)
- **Dados no client:** TanStack Query só em telas interativas (kanban, editor, filtros ao vivo)
- **Testes:** Vitest (cálculos e utils), Playwright (fluxos críticos), pgTAP ou SQL de teste para RLS
- **Qualidade:** ESLint, Prettier, `tsc --noEmit` e testes no CI (GitHub Actions). Preview por PR na Vercel

### 5.2 Estrutura de pastas

```
/app
  /(public)            → /, /auth, /auth/redefinir-senha, /convite
  /(public)/reunioes/[token]       → ata pública (SSR + OG tags)
  /(public)/atividades/[token]     → atividade pública
  /(agencia)           → layout com sidebar da agência (admin/collaborator)
     /dashboard  /clientes  /clientes/[slug]/...  /atividades  /reunioes
     /financeiro  /educacao  /ferramentas/...  /usuarios  /notificacoes  /configuracoes
  /area-cliente        → layout do cliente (client)
  /api
     /webhooks/metrics       (ex-vivaz-webhook)
     /public/clients         (ex-vivaz-clients)
     /cron/meta-sync
     /integrations/...       (proxies Odoo/Pipedrive/Reportei)
/components/ui         → shadcn re-tematizado
/components/vivaz      → componentes de marca (PageHeader, KpiTile, StatusPill, EmptyState…)
/features/<modulo>     → componentes, queries, actions e schemas de cada módulo
/lib/supabase          → server.ts, client.ts, middleware.ts, admin.ts (service role, só servidor)
/lib/integrations      → asaas.ts, meta.ts, odoo.ts, pipedrive.ts, reportei.ts, resend.ts, ai.ts
/lib/calc              → cálculos portados do legado (projeções, DRE, matrizes, precificação) + testes
/supabase/migrations   → schema versionado
/scripts/migration     → restore, limpeza, cópia de storage, validação
/docs                  → PRD, ADR, runbook de cutover
```

## 6. Modelo de dados

**Princípio:** manter as tabelas e os IDs atuais e evoluir por migrations. Nenhuma tabela com dados é renomeada no MVP. Tabelas sem uso ficam no banco, sem UI, até decisão.

### 6.1 Domínios e tabelas

| Domínio | Tabelas | Observação |
|---|---|---|
| Identidade | `profiles`, `user_roles`, `client_users` | + `profiles.is_active`, `profiles.last_seen_at` |
| Clientes | `clients` | + backfill de `slug`, `health_score`, `health_reasons jsonb`, `logo_url`, `brand_color` |
| Reuniões | `meeting_minutes`, `meeting_sections`, `meeting_metrics`, `meeting_channels`, `meeting_experiments`, `meeting_approvals`, `meeting_approval_items`, `meeting_participants`, `meeting_files`, `meeting_action_links`, `meeting_templates` | + `public_share_enabled`, `visible_to_client`, `published_at`. `UNIQUE(meeting_id, section_key)` |
| Atividades | `tasks`, `task_comments` | + `status_group`, `stage`, `sort_index`, `approval_status`, `public_share_enabled` |
| Performance | `meta_connections`, `meta_daily_insights`, `meta_sync_runs`, `crm_integrations`, `pipedrive_cache`, `client_dashboards`, `client_performance_entries`, `performance_reports`, `vivaz_dashboard_config`, `vivaz_metrics`, `reportei_*` | Tokens para o Vault |
| Financeiro | `asaas_customer_links`, `payment_invoices`, `asaas_config` | Chave Asaas passa para env. `asaas_config` vira legado |
| Ferramentas | `projections`, `dre_simulations`, `ecommerce_diagnostics`, `inside_sales_*`, `ml_pricing_simulations`, `performance_matrix_diagnostics`, `performance_simulation_scenarios` | Sem mudança de schema |
| Trilhas | `edu_categories`, `edu_resources`, `edu_tags`, `edu_resource_tags`, `sdr_playbook_sections`, `sdr_process_stages`, `glossary_terms` | Sem mudança |
| IA | `ai_knowledge_base`, `ai_chat_sessions`, `ai_chat_messages` | Embeddings opcionais (fase 6) |
| Notificações | `notifications`, `notification_preferences` | Insert só pelo servidor |
| **Nova** | `activity_log` | Auditoria (quem, o quê, quando, cliente). Alimenta a timeline do cliente |
| Legado sem UI | `projects`, `messages` | Manter, sem tela |

### 6.2 Migrations de correção (ordem)

1. `0001_baseline.sql`: schema `public` exatamente como no Lovable (gerado do dump), mais funções e triggers.
2. `0002_dedupe_meeting_sections.sql`: mantém a linha mais recente (`updated_at`, depois `created_at`, depois `id`) por `(meeting_id, section_key)`, apaga o resto e cria o `UNIQUE`. **Antes:** exportar as linhas apagadas para `scripts/migration/out/meeting_sections_duplicates.csv`.
3. `0003_task_status_groups.sql`: adiciona `status_group` e `stage` e popula pelo mapa da 6.3.
4. `0004_client_slugs.sql`: backfill de `clients.slug` (unaccent + kebab-case, único).
5. `0005_sharing_flags.sql`: `public_share_enabled` (atas e tarefas). Para migrados, **true** onde existe `share_token` ou `slug` (mantém os links que já circularam). Novos nascem `false`. Também `visible_to_client default true`.
6. `0006_rls_rewrite.sql`: remove todas as policies públicas e reescreve as RLS por papel (seção 9.1).
7. `0007_auth_hook.sql`: função `custom_access_token_hook` que injeta `user_role` e `client_ids`.
8. `0008_activity_log.sql`: tabela + triggers em `tasks`, `meeting_minutes` e `clients`.
9. `0009_vault_secrets.sql`: move `meta_connections.token_ciphertext` e `crm_integrations.api_key_encrypted` para o Vault e guarda só o `secret_id`.
10. `0010_storage_urls.sql`: troca `https://dxvgiodsfbdmifqynfog.supabase.co/storage/v1/object/public/` pela URL do projeto novo em `meeting_sections.content_json`, `meeting_minutes.content`, `tasks.description`, `edu_resources.url/file_path` e `ai_knowledge_base.file_url`.

### 6.3 Normalização de status de atividade

`status_group` (enum `task_status_group`): `todo` · `doing` · `review` · `blocked` · `done` · `cancelled`
`stage` (texto): a etapa específica da categoria, que continua aparecendo no card (ex.: "Briefing", "Criação").

| Valor antigo | `status_group` | `stage` |
|---|---|---|
| pendente, solicitado, briefing | todo | o próprio valor |
| em_andamento, planejamento, criacao, configuracao, desenvolvimento, producao, execucao, em_execucao, em_analise, analise, ajustes, ativa, agendado, monitoramento, aprovado | doing | o próprio valor |
| revisao, aguardando_aprovacao | review | o próprio valor |
| pausada | blocked | pausada |
| concluido, finalizada, entregue, publicada, publicado, enviado, encerrada | done | o próprio valor |
| cancelado | cancelled | — |

Todos os contadores, filtros e o kanban usam `status_group`. A coluna `status` antiga fica, sincronizada por trigger, até ser removida numa versão futura.

## 7. Requisitos funcionais

Legenda de prioridade: **P0** = necessário para o cutover · **P1** = logo após · **P2** = evolução.

### 7.1 Cockpit da agência (`/dashboard`): P0
- Saudação + **"Meu dia"**: minhas atividades vencendo hoje e atrasadas, reuniões de hoje com botão "Abrir ata" ou "Criar ata".
- KPIs: clientes ativos, **MRR** (soma dos fees ativos; com Asaas, assinaturas ativas), atividades atrasadas, reuniões na semana, cobranças vencidas.
- **Saúde da carteira** por cliente, com score de 0 a 100 e motivos:
  - −25 se houver atividades atrasadas (−5 por atividade, até −25)
  - −20 se a última reunião tiver mais de 30 dias
  - −30 se houver cobrança vencida no Asaas
  - −15 se o sync do Meta falhou ou está há mais de 3 dias sem rodar
  - Faixas: ≥ 80 saudável, 50 a 79 atenção, < 50 risco
- Feed de atividade recente (`activity_log`).
- Todos os cards levam a rotas que existem.

### 7.2 Clientes: P0
- **Lista:** tabela e cards com busca, filtro por status e segmento, score de saúde, fee, próxima reunião e responsável. Cadastro em drawer lateral (não modal), com validação de CNPJ e máscara de telefone.
- **Cliente 360°** (`/clientes/[slug]`): header fixo com logo, nome, status, fee, tempo de casa, saúde e ações rápidas (Nova ata · Nova atividade · Compartilhar acesso). Abas com URL própria (`/clientes/setima/reunioes`, não `?tab=`):
  1. **Visão geral:** resumo, KPIs, próximos passos do último plano de ação, timeline.
  2. **Atividades:** lista, kanban e calendário do cliente.
  3. **Reuniões:** linha do tempo das atas, com status e indicador de compartilhamento.
  4. **Performance:** Meta Ads, funil do CRM (Odoo ou Pipedrive, conforme configurado), metas versus realizado.
  5. **Dashboards:** embeds.
  6. **Financeiro:** cobranças, assinaturas e NFs do cliente.
  7. **Acessos:** usuários do cliente, com convidar, reenviar convite, resetar senha e remover acesso.
  8. **Integrações:** Meta (conta de anúncio, token, último sync, botão "sincronizar agora"), CRM, Reportei, webhook do Make (token, com copiar e regenerar).
  9. **Trilhas** e **IA** (P2).

### 7.3 Reuniões (atas): P0
- **Agenda global** (`/reunioes`): calendário e lista de todas as reuniões, filtro por cliente.
- **Editor único** (`/clientes/[slug]/reunioes/[meeting]`), evolução do v3:
  - Header: título, data e hora, duração, link da call, participantes (Vivaz e cliente), período analisado, canais em foco, responsável, status (`rascunho → em revisão → aprovada`), visibilidade (visível ao cliente, link público).
  - Seções fixas, com sidebar de navegação e progresso: Resumo executivo · KPIs (meta × realizado, variação automática) · Performance por canal · Diagnóstico · Retrovisor (atividades do período, puxadas automaticamente) · Experimentos · Plano de ação · Aprovações · Notas livres (rich text).
  - **Autosave com debounce (1,5 s) por upsert**, indicador "salvo/salvando" e proteção contra duas abas abertas (`updated_at` otimista).
  - **Plano de ação → atividades:** cada item vira atividade com um clique (ou "enviar todos"), já vinculada à ata (`meeting_action_links`), com responsável, prazo e dono (`vivaz`/`cliente`).
  - **Duplicar a partir da última ata** do cliente (traz KPIs, canais e pendências).
  - **Modo apresentação** em tela cheia, com navegação por teclado, para usar na call.
  - Exportar em PDF.
- **Atas v1/v2:** abrem num visualizador legado somente leitura, com o botão "Converter para o novo formato", que copia o HTML para "Notas livres".
- **Link público** (`/reunioes/[slugOuToken]`): SSR, OG tags (título da ata + logo Vivaz), sem sidebar, com CTA discreto "Acessar o HuB". Se o compartilhamento estiver desligado: 404 amigável.

### 7.4 Atividades: P0
- **Global** (`/atividades`) e por cliente. Visões: lista (agrupada por status ou cliente), kanban (colunas = `status_group`, arrastar e soltar), calendário.
- Filtros salvos: "Minhas", "Atrasadas", "Aguardando cliente", "Desta semana".
- Detalhe em painel lateral (sheet): título, cliente, categoria e etapa, responsável, dono (Vivaz ou cliente), prioridade, prazo, briefing rico com imagens, comentários com @menção, anexos, histórico, ata de origem.
- **Fluxo de aprovação do cliente:** a atividade em `review` com `approval_status = pending` aparece para o cliente com os botões "Aprovar" e "Pedir ajuste" (o pedido exige comentário). Gera notificação.
- O cliente pode **solicitar** uma atividade (`source = 'client_request'`, entra como `todo` na fila da Vivaz).
- Link público opcional (`/atividades/[slugOuToken]`).

### 7.5 Área do cliente (`/area-cliente`): P0
- Mesmo design, navegação enxuta: Início · Reuniões · Atividades · Performance · Dashboards · Financeiro · Trilhas.
- **Início:** "o que precisa de você" (aprovações pendentes, atividades com dono `cliente`), última ata com próximos passos, KPIs do mês, próxima reunião.
- Só vê atas com `visible_to_client = true`.
- Seletor de empresa quando o usuário estiver vinculado a mais de um cliente.
- Vivaz AI aparece desabilitado com "em breve" até a fase 6.

### 7.6 Performance e integrações: P0 para a Sétima (Meta + Odoo), P1 para o resto
- **Meta Ads:** sync diário por Vercel Cron (madrugada, horário de Brasília) + botão manual. Upsert por `(client_id, ad_account_id, level, entity_id, date)`. Telas: faixa de KPIs (investimento, impressões, cliques, CTR, CPC, CPM, leads, CPL, compras, ROAS), tendência, tabela por campanha, funil de mídia, comparação com o período anterior.
- **Odoo (Sétima):** porta a lógica atual do `odoo-proxy` (incluindo o parser de notas descrito em `.lovable/plan.md`: data original, origem, campanha, conjunto, anúncio) com cenário atual (snapshot) e funil histórico (coorte), mais o painel de diagnóstico da base usada.
- **Pipedrive:** funil, deals por etapa, motivos de perda, origem, setor, campanha (cache em `pipedrive_cache`).
- **Reportei e embeds:** cadastro de dashboard por URL ou iframe, com sanitização (domínios permitidos).
- **Webhook Make** (`POST /api/webhooks/metrics`): mesmo payload do `vivaz-webhook` (`token`, `channel`, `date`, `metrics{}`), mesmas respostas de erro, rate limit simples.
- **API de clientes Make** (`GET /api/public/clients`): mesmo contrato do `vivaz-clients`, autenticado por `x-api-key` (`VIVAZ_MAKE_API_KEY`).

### 7.7 Financeiro: P1 (leitura no P0 para não quebrar a aba)
- Visão agência: MRR, recebido no mês, a receber, vencido, inadimplência por cliente, lista de assinaturas e cobranças (Asaas), criar e editar cobrança, segunda via, enviar por WhatsApp (link `wa.me`).
- Vínculo cliente ↔ customer do Asaas (busca por CNPJ).
- Upload de NF por cobrança (bucket privado `invoices`, URL assinada).
- **Regra de segurança:** cliente só vê cobranças dos customers vinculados ao seu `client_id`, com o filtro aplicado no servidor.

### 7.8 Usuários e acessos (`/usuarios`): P0
- Lista com papel, clientes vinculados, último acesso e status (ativo, convite pendente, desativado).
- **Convidar** (Admin API `inviteUserByEmail`, e-mail PT-BR com a marca Vivaz) → o usuário define a senha em `/convite`.
- **Resetar senha** (envia link), **desativar** (bloqueia login sem apagar o histórico), **excluir** (remove de `auth.users`, só admin, com confirmação digitando o e-mail).
- Vincular e desvincular vários clientes.
- Tudo via Server Actions com service role. Nada de `signUp` no browser.
- Login: e-mail e senha + "esqueci minha senha". Magic link opcional (P2).

### 7.9 Notificações: P1
- Sino com Realtime, página `/notificacoes`, preferências por tipo (tarefas, reuniões, comentários, cobranças, NFs).
- E-mail via Resend, com remetente `hub@vivazagencia.com.br` e template da marca.
- Gatilhos: atividade atribuída, comentário ou @menção, aprovação pedida ou respondida, ata publicada, cobrança vencendo ou vencida, NF anexada.

### 7.10 Trilhas e Processos: P1
- Biblioteca (vídeo do YouTube embutido, PDF, link) por categoria, tag e nível, escopo global ou por cliente.
- Playbook SDR: etapas (critérios de entrada e saída, checklist, templates, objeções), cadência, glossário. Edição em markdown com preview.

### 7.11 Ferramentas: P1
- Projeção de faturamento, Matriz Inside Sales, Matriz E-commerce, Matriz Performance Pro, Precificação Mercado Livre, Precificação de Produto, DRE Projetado.
- **Os cálculos (`src/lib/**/calc*.ts`, benchmarks e regras) são portados sem alteração de lógica**, com testes de caracterização escritos a partir de entradas e saídas do legado antes de qualquer refatoração.
- Salvar o resultado no cliente e anexar o diagnóstico a uma ata (seção Diagnóstico).
- Copilot de IA das matrizes (P2) via Anthropic.

### 7.12 Vivaz AI: P2
- Chat por cliente com a base de conhecimento (`ai_knowledge_base`: arquivos, URLs, atas e atividades) e ações rápidas (relatório mensal, gargalos, sugestões). Upload de documento com parse e resumo.

### 7.13 Transversais
- **Busca global (⌘K):** clientes, atas, atividades, páginas. P1.
- **Configurações** (`/configuracoes`, admin): integrações globais (Odoo, Asaas), templates de ata, categorias e etapas de atividade, e-mail. P1.
- **Estados vazios, de carregamento (skeleton) e de erro** em todas as telas. P0.

## 8. Design system e UI

Fonte: design system Vivaz (README + `colors_and_type.css`). **Tema claro por padrão.**

### 8.1 Tokens (copiar para `app/globals.css` como CSS vars e mapear no Tailwind)

```css
:root{
  --violet-500:#DA60F4; --violet-600:#C13EE3; --violet-700:#A419BC; --violet-800:#7A0F8E;
  --grad-violet:linear-gradient(135deg,#E07AF5 0%,#C24EE5 45%,#8E1AAE 100%);
  --ink-900:#1F1821; --ink-800:#2B232F; --ink-700:#3D3540; --ink-500:#6F6873;
  --ink-300:#B4AFB7; --ink-100:#EFEFEF; --ink-50:#F7F6F8; --white:#FFFFFF;
  --success:#2DBE74; --warning:#F2B61C; --danger:#E5484D; --info:#5B8FF9;
  --font-display:"Good Times","Orbitron","Eurostile",system-ui,sans-serif;
  --font-body:"Montserrat","Helvetica Neue",Arial,system-ui,sans-serif;
  --r-xs:4px; --r-sm:8px; --r-md:14px; --r-lg:22px; --r-pill:999px;
  --shadow-sm:0 1px 2px rgba(31,24,33,.08),0 1px 1px rgba(31,24,33,.04);
  --shadow-md:0 6px 18px rgba(31,24,33,.10),0 2px 4px rgba(31,24,33,.06);
  --shadow-violet:0 14px 38px rgba(164,25,188,.35),0 4px 10px rgba(164,25,188,.18);
  --ease-out:cubic-bezier(.16,1,.3,1); --dur-fast:120ms; --dur-base:220ms;
}
```

Mapeamento para o shadcn: `--background: ink-50` · `--card: white` · `--foreground: ink-900` · `--muted-foreground: ink-500` · `--border: rgba(31,24,33,.08)` · `--primary: violet-700` (texto branco) · `--accent: violet-500` · `--ring: violet-500` · `--destructive: danger` · `--radius: 14px`.

### 8.2 Regras de uso
- **Contraste (medido):** `violet-500` sobre branco = 3,0:1, o que **reprova para texto**. Use `violet-700` (6,1:1) para texto, links e botão primário com texto branco. `violet-500` fica para preenchimentos, foco, série principal de gráfico, indicador de aba ativa e badges com texto `ink-900` (5,75:1).
- **Tipografia:** Montserrat para toda a UI. Good Times/Orbitron em CAIXA ALTA, com tracking de 0,04em, só em: título de página (28 a 32 px), números grandes de KPI, eyebrows/labels (12 px, tracking 0,14em, `violet-700`) e no wordmark. Nunca em tabela, formulário ou texto corrido.
- **Escala do app** (mais densa que a do site): H1 32 · H2 24 · H3 18 · corpo 14 · caption 12. Números tabulares (`tabular-nums`) em tabelas e KPIs.
- **Cantos:** cards e inputs 14 px, painéis e modais 22 px, botões primários e chips em pílula.
- **Sombras** quentes e sutis. `--shadow-violet` só no CTA principal da tela.
- **Gradiente** só no símbolo, no card de destaque do cliente e na tela de login. Nunca em botão ou fundo grande.
- **Ícones:** Lucide, traço 1,75, 20 px inline e 24 px em botões, `currentColor`.
- **Movimento:** 120 ms em hover, 220 ms em entradas, `--ease-out`, sem bounce. Respeitar `prefers-reduced-motion`.
- **Voz:** PT-BR, "você", sem emoji na UI, sem exclamação em título. Remover os emojis dos templates de ata legados na renderização nova.
- **Números como protagonistas:** KPI grande em display, unidade menor, legenda curta em Montserrat.
- **Fonte Good Times:** licenciada. Usar Orbitron até o `.woff2` ser colocado em `/public/fonts` (via `next/font/local`).

### 8.3 Layout e componentes
- **Shell:** sidebar branca recolhível (ícone + rótulo), logo Vivaz (símbolo + "HUB"), seletor de cliente fixo no topo da sidebar (abre a Cliente 360° direto), itens: Início, Clientes, Atividades, Reuniões, Financeiro, Trilhas, Ferramentas, Usuários (admin), Configurações (admin). Topbar com breadcrumb, busca ⌘K, sino e avatar.
- **Componentes de marca** (`/components/vivaz`): `PageHeader` (eyebrow + título display + ações), `KpiTile`, `HealthBadge`, `StatusPill` (cor por `status_group`), `OwnerChip` (Vivaz/Cliente), `ClientAvatar`, `EmptyState`, `SectionCard`, `Timeline`, `DataTable` (TanStack Table: ordenação, filtro, colunas visíveis).
- **Cores de status:** todo = `ink-300`/`ink-700` · doing = `info` · review = `warning` · blocked = `danger` · done = `success` · cancelled = `ink-300`.
- **Responsivo:** a área do cliente precisa funcionar bem no celular (cliente abre pelo WhatsApp), com bottom nav no mobile. A agência é desktop-first, mas utilizável no tablet.
- **Acessibilidade:** WCAG 2.1 AA, foco visível (`ring violet-500`), navegação por teclado no kanban (dnd-kit keyboard sensor), `aria-live` no autosave.

## 9. Requisitos não-funcionais

### 9.1 Segurança
- RLS em todas as tabelas, com helpers `private.user_role()` e `private.user_client_ids()` lendo o JWT (schema `private`, porque o Supabase não permite criar funções no schema `auth`).
  - admin e collaborator: tudo, exceto `user_roles` e Configurações (só admin).
  - client: `SELECT` onde `client_id = ANY(user_client_ids())`. Nas atas, também `visible_to_client`. `INSERT` em `task_comments` e solicitações de atividade. `UPDATE` restrito a `approval_status` e comentários.
  - anon: **nenhuma** policy. As páginas públicas usam o service role no servidor, com consulta por token e verificação de `public_share_enabled`.
- Service role key só em código de servidor (`lib/supabase/admin.ts` com `import 'server-only'`).
- Segredos de integração em variáveis da Vercel ou no Supabase Vault. Nunca no client nem em log.
- Webhooks com token por cliente + rate limit. Retornos de erro sem stack trace.
- Headers de segurança (CSP com `frame-src` restrito aos domínios de dashboard permitidos).
- Rodar `get_advisors` (segurança e performance) do Supabase antes do cutover e zerar os alertas críticos.

### 9.2 Performance
- LCP < 2,0 s nas telas principais (Vercel Speed Insights).
- Índices: `tasks(client_id, status_group, due_date)`, `meeting_minutes(client_id, meeting_date desc)`, `meta_daily_insights(client_id, date)`, `notifications(user_id, is_read)`.
- Paginação no servidor em listas acima de 50 itens. Insights do Meta agregados no banco (view ou RPC), não no browser.

### 9.3 Observabilidade
- Logs estruturados nas rotas de integração (cliente, duração, status). Tabela `meta_sync_runs` mantida.
- Sentry (ou Vercel Observability) para erros de front e servidor.

### 9.4 Testes mínimos para o cutover
- Vitest: todos os `lib/calc/*` (caracterização), mapa de status, slugify, score de saúde.
- Playwright: login (admin e cliente) · criar ata → enviar plano para atividades → cliente aprova · abrir link público antigo · webhook Make.
- RLS: um cliente da Barbarela não enxerga nada da Sétima. Anônimo não lê nenhuma tabela.

## 10. Migração de dados, acessos, links e domínio

### 10.1 O que é preservado e como

| Item | Como | Resultado |
|---|---|---|
| Tabelas `public` | Export oficial do Lovable (`.backup`, pg_dump custom) → restore em Postgres 16 local → limpeza → carga no Supabase novo | Mesmos UUIDs e FKs |
| Usuários e senhas | Linhas de `auth.users` e `auth.identities` copiadas do dump (com `encrypted_password` bcrypt) | Mesma senha. Todos logam de novo uma vez |
| Papéis e vínculos | `user_roles`, `client_users`, `profiles` | Iguais, com as correções da 10.4 |
| Arquivos | Download dos 4 buckets (Lovable → More → Storage). O público também pode sair pelas URLs listadas em `storage.objects` do dump. Upload no Supabase novo com o **mesmo caminho** | Mesmos caminhos |
| URLs de imagem nas atas | Migration `0010` troca o host antigo pelo novo | Imagens carregam |
| Links públicos | Mesmo formato de rota + `public_share_enabled = true` nos migrados | Links do WhatsApp continuam abrindo |
| Domínio | `hub.vivazagencia.com.br` sai do Lovable e entra na Vercel (CNAME) | Mesmo endereço |
| Integrações externas | Make (URL nova dos 2 endpoints), Meta (token), Odoo, Pipedrive, Asaas, Reportei, Resend | Reconfiguradas no cutover |

### 10.2 Passo a passo (runbook resumido; o completo vai em `docs/runbook-cutover.md`)

**Ensaio (sem afetar ninguém):**
1. Criar o Supabase `hub-vivaz` (São Paulo). Habilitar `vector`, `pgcrypto`, `uuid-ossp` e `unaccent`.
2. Lovable → More → Database → Manage → Settings → **Export data** → baixar o `.backup` (pode demorar; o Lovable avisa por e-mail; limite de 1 export a cada 24 h).
3. `docker run postgres:16` → `pg_restore --no-owner --no-privileges` no staging local.
4. Gerar `0001_baseline.sql` a partir do schema `public` restaurado (`pg_dump --schema-only --schema=public`), limpando grants e owners do Lovable.
5. Aplicar as migrations `0001` a `0010` no Supabase novo (branch de dev ou projeto de staging).
6. Script `scripts/migration/load-data.ts`: copia os dados de `public` (ordem topológica de FKs, `session_replication_role = replica` durante a carga), depois `auth.users` e `auth.identities` (só as colunas compatíveis com a versão atual do GoTrue).
7. Script `scripts/migration/copy-storage.ts`: sobe os arquivos com os mesmos `bucket/path`.
8. Script `scripts/migration/validate.ts`: compara contagem por tabela (origem × destino), checksum de colunas-chave, que nenhuma FK fique órfã, e que 100% dos objetos de storage estejam presentes. Gera `out/validation-report.md`.
9. Testar no preview da Vercel: login do Diego (admin) com a senha atual, ver a Sétima inteira, abrir 5 links públicos antigos trocando o host pelo do preview.

**Cutover (janela de cerca de 1 h, fora do horário dos clientes):**
1. Avisar a Sétima (e-mail curto: "o HuB fica em manutenção das X às Y; depois é só entrar com a mesma senha").
2. Congelar edições no Lovable (combinar com o time).
3. Export final → restore → load → copy storage → validate (os scripts do ensaio).
4. Supabase Auth: Site URL `https://hub.vivazagencia.com.br`, Redirect URLs (+ `*.vercel.app` de preview), SMTP via Resend, templates PT-BR.
5. Vercel: adicionar o domínio, remover o domínio no Lovable, ajustar o DNS (CNAME `hub` → valor indicado pela Vercel), esperar o SSL.
6. Make: trocar as URLs dos cenários que chamam `vivaz-webhook` e `vivaz-clients`.
7. Smoke test com o checklist (seção 11, critérios do F4).
8. Lovable fica publicado só em `*.lovable.app` por 14 dias (rollback = voltar o DNS).

### 10.3 Critérios de aceite da migração
- Contagem igual em 100% das tabelas, exceto `meeting_sections` (= número de pares únicos `meeting_id + section_key`).
- 11 de 11 usuários presentes. Login testado com pelo menos 1 admin e 1 cliente da Sétima.
- 145 de 145 objetos de storage presentes. Zero imagem quebrada nas 39 atas da Sétima.
- Os links públicos de amostra abrem com o mesmo conteúdo.

### 10.4 Correções de acesso a decidir antes do cutover
- **Fernando (setima.cc):** criado hoje com papel `client`, mas **sem vínculo com a Sétima**. Hoje ele não vê nada. Vincular?
- **Fernanda (setima.cc)** e **Matheus (setimaarte/brandspot):** sem papel. Vincular à Sétima como `client` ou desativar?
- **diegorosa@gmail.com:** papel `client` sem cliente (provável conta de teste). Desativar?
- Clientes cadastrados sem uso (Plenie, Green UP, Delta Global, Baglione, Historicar) e Barbarela (teste): manter como estão (pedido do Diego) e marcar com `status` real (ativo, inativo ou teste) para não inflar MRR e saúde.

## 11. Roadmap

| Fase | Entregas | Critério de pronto | Tamanho |
|---|---|---|---|
| **F0 Fundação** ✅ | Repo Next.js, CI, Vercel preview, tokens Vivaz + shadcn re-tematizado, shell (sidebar, topbar), `CLAUDE.md`, Supabase CLI ligado | Preview no ar com login fake e páginas vazias navegáveis | S |
| **F1 Dados e auth** | Ensaio completo da migração (10.2, passos 1 a 9), migrations 0001 a 0010, RLS nova, auth hook, tipos gerados | `validation-report.md` 100% verde. Login real do admin no preview | M |
| **F2 Núcleo agência** | Login, convite e reset, Usuários e acessos, Clientes (lista + 360° com Visão geral, Acessos e Integrações), Cockpit | Diego gerencia acessos da Sétima sem SQL | M |
| **F3 Reuniões + atividades** | Editor único, visualizador legado, apresentação, link público, plano → atividades, atividades (lista, kanban, calendário, detalhe, comentários, aprovação) | Fluxo "ata → atividades → cliente aprova" no Playwright | L |
| **F4 Área do cliente + Sétima** | Área do cliente completa, Performance Meta (cron) + Odoo, Dashboards (embeds), Financeiro em leitura | **Cutover**: checklist 10.3 + Sávio/Timm logam e veem tudo | M |
| **F5 Financeiro + notificações** | Asaas completo (criar e editar cobrança, NF), notificações in-app e e-mail, Pipedrive, webhooks Make | Cobrança criada pelo HuB aparece no Asaas | M |
| **F6 Ferramentas, trilhas e IA** | As 7 ferramentas portadas com testes, Trilhas e Playbook, Vivaz AI (Claude), busca ⌘K, Configurações | Resultados das ferramentas iguais ao legado nos casos de teste | L |

**Status:** F0 entregue em 11/12/2026 (ver `docs/CHANGELOG.md`; `supabase link` fica para a F1, quando o projeto existir).

**MVP de cutover = F0 a F4.** Até lá o HuB antigo segue em produção, sem interrupção.

## 12. Riscos

| Risco | Prob. | Impacto | Mitigação |
|---|---|---|---|
| Colunas de `auth.users` do dump incompatíveis com a versão do GoTrue no projeto novo | Média | Alto | Copiar só as colunas da interseção. Testar login no ensaio. Plano B: convite com "definir nova senha" |
| Export do Lovable demorar ou falhar | Baixa | Médio | Ensaio com antecedência (1 export a cada 24 h). Arquivo guardado fora do Lovable |
| Edição no HuB antigo durante a janela | Média | Médio | Congelamento combinado + export final só depois do congelamento |
| Sync do Meta estourar o tempo da função | Média | Baixo | Uma execução por cliente/conta, janela de dias incremental, `maxDuration` configurado |
| Lógica das ferramentas mudar sem querer na portabilidade | Média | Médio | Testes de caracterização antes do port |
| Links antigos com formato inesperado | Baixa | Médio | Rota aceita slug, `share_token` e UUID. Log de 404 em `/reunioes/*` na primeira semana |
| Cliente estranhar o visual novo | Baixa | Baixo | Mesmos nomes de menu. Aviso curto no e-mail de manutenção |

## 13. Métricas de sucesso (90 dias)
- 0 incidentes de acesso indevido (RLS) e 0 perda de dado.
- 100% das reuniões da Sétima com ata no HuB e plano de ação enviado para atividades.
- Login semanal de pelo menos 2 usuários da Sétima.
- Atividades atrasadas da Vivaz < 10% do total aberto.
- Tempo para montar uma ata a partir da anterior < 15 min.

## 14. Questões em aberto
1. As correções de acesso da 10.4 (Fernando, Fernanda, Matheus, conta de teste).
2. Colaboradores veem o Financeiro? (Proposta: só leitura.)
3. Reportei continua ou os dashboards migram para telas nativas a partir dos dados do Meta e do CRM?
4. Licenciar a Good Times agora ou seguir com Orbitron?
5. Qual provedor de DNS de `vivazagencia.com.br` (Registro.br, Cloudflare…), para preparar a troca do CNAME?
6. O Diego tem acesso ao painel do Make para trocar as URLs dos dois webhooks no cutover?

---

## Apêndice A: Rotas antigas → novas

| Antiga | Nova | Nota |
|---|---|---|
| `/` | `/` | Landing + CTA "Entrar" (redireciona se logado) |
| `/auth` | `/auth` | + `/auth/redefinir-senha`, `/convite` |
| `/dashboard` | `/dashboard` | Cockpit |
| `/clientes`, `/clientes/:id` | `/clientes`, `/clientes/[slug]/(visao-geral)` | UUID → redirect 308 para o slug. `?tab=x` → redirect para `/clientes/[slug]/x` |
| `/clientes/:clientId/reunioes/:meetingId` | `/clientes/[slug]/reunioes/[meeting]` | Aceita UUID ou slug |
| `/usuarios`, `/financeiro`, `/educacao`, `/notificacoes`, `/ferramentas/*` | iguais | |
| `/area-cliente/*` (incl. `/atas`, `/reunioes/:id`, `/atividades`, `/performance`, `/dashboards`, `/trilhas`, `/vivaz-ai`) | iguais | `/area-cliente/atas` → redirect para `/area-cliente/reunioes` |
| `/reunioes/:token` | `/reunioes/[token]` | Slug, `share_token` ou UUID. Token → redirect para o slug (como hoje) |
| `/atividades/:token` | `/atividades/[token]` | Idem |
| — | `/atividades`, `/reunioes` | Novas visões globais (autenticadas) |

## Apêndice B: Edge functions → servidor Next.js

| Antiga (Deno) | Nova | Segredos |
|---|---|---|
| `asaas-api` | `lib/integrations/asaas.ts` + Server Actions | `ASAAS_API_KEY`, `ASAAS_ENV` |
| `meta-sync-insights` | `/api/cron/meta-sync` + action "sincronizar agora" | `META_ACCESS_TOKEN` (ou token por cliente no Vault), `META_AD_ACCOUNT_ID` (fallback) |
| `odoo-proxy` | `lib/integrations/odoo.ts` | `ODOO_URL`, `ODOO_DB`, `ODOO_USERNAME`, `ODOO_API_KEY` |
| `pipedrive-proxy`, `pipedrive-data` | `lib/integrations/pipedrive.ts` | `PIPEDRIVE_API_KEY` (ou por cliente no Vault) |
| `reportei-data` | `lib/integrations/reportei.ts` | `REPORTEI_API_KEY` |
| `send-notification-email` | `lib/integrations/resend.ts` | `RESEND_API_KEY` |
| `vivaz-ai-chat`, `parse-document`, `inside-sales-copilot*` | `lib/integrations/ai.ts` (AI SDK + Anthropic) | `ANTHROPIC_API_KEY` |
| `vivaz-webhook` | `POST /api/webhooks/metrics` | token por cliente (`vivaz_dashboard_config.webhook_token`) |
| `vivaz-clients` | `GET /api/public/clients` | `VIVAZ_MAKE_API_KEY` |

## Apêndice C: Variáveis de ambiente (Vercel)

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=          # só servidor
NEXT_PUBLIC_APP_URL=https://hub.vivazagencia.com.br
LEGACY_STORAGE_HOST=https://dxvgiodsfbdmifqynfog.supabase.co   # usado só nos scripts de migração
ASAAS_API_KEY=  ASAAS_ENV=production
META_ACCESS_TOKEN=  META_AD_ACCOUNT_ID=
ODOO_URL=  ODOO_DB=  ODOO_USERNAME=  ODOO_API_KEY=
PIPEDRIVE_API_KEY=
REPORTEI_API_KEY=
RESEND_API_KEY=  EMAIL_FROM="HuB Vivaz <hub@vivazagencia.com.br>"
ANTHROPIC_API_KEY=
VIVAZ_MAKE_API_KEY=
CRON_SECRET=
```
