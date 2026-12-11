# CLAUDE.md: HuB Vivaz 2.0

## Produto (5 linhas)

O HuB Vivaz é o sistema central da Vivaz Agência: clientes, reuniões (atas), atividades, financeiro, performance, trilhas e ferramentas.
Tem duas visões: **agência** (`admin`, `collaborator`) e **cliente** (`client`, só os clientes vinculados), além de links públicos de ata e de atividade.
Esta versão reconstrói o app que roda no Lovable, preservando dados, UUIDs, slugs, `share_token`, hashes de senha, links e o domínio `hub.vivazagencia.com.br`.
A Sétima é o único cliente ativo e tem o histórico mais importante: **nada pode ser perdido**.
Especificação: `docs/PRD-HuB-Vivaz.md`. Arquitetura: `docs/ADR-001-arquitetura-hub-vivaz.md`. Histórico: `docs/CHANGELOG.md`.

## Stack

- Next.js (App Router) + TypeScript strict, Server Components por padrão
- Tailwind CSS + shadcn/ui re-tematizado (design system Vivaz, PRD seção 8), lucide-react
- Supabase: Postgres, Auth (`@supabase/ssr`), Storage, Vault. Região `sa-east-1`
- react-hook-form + zod (o mesmo schema valida a Server Action)
- TanStack Query só em telas interativas (kanban, editor)
- Vitest (unidade/caracterização), Playwright (fluxos), GitHub Actions (CI), Vercel (deploy + preview por PR)
- Idioma: **produto em PT-BR** (UI, e-mails, erros). **Código e nomes técnicos em inglês.**

## Estrutura de pastas (PRD 5.2)

```
/app
  /(public)            → /, /auth, /auth/redefinir-senha, /convite, /reunioes/[token], /atividades/[token]
  /(agencia)           → layout da agência (admin/collaborator): /dashboard /clientes /atividades /reunioes
                          /financeiro /educacao /ferramentas /usuarios /notificacoes /configuracoes
  /area-cliente        → layout do cliente (client)
  /api                 → webhooks/metrics, public/clients, cron/meta-sync, integrations/*
/components/ui         → shadcn re-tematizado
/components/vivaz      → componentes de marca (PageHeader, KpiTile, StatusPill, EmptyState…)
/features/<modulo>     → componentes, queries, actions e schemas de cada módulo
/lib/supabase          → server.ts, client.ts, middleware.ts, admin.ts (service role, só servidor)
/lib/integrations      → asaas, meta, odoo, pipedrive, reportei, resend, ai
/lib/calc              → cálculos portados do legado + testes de caracterização
/supabase/migrations   → schema versionado (Supabase CLI)
/scripts/migration     → restore, limpeza, cópia de storage, validação
/legacy                → código do app antigo: fonte da LÓGICA DE NEGÓCIO, não de arquitetura nem de UI
/docs                  → PRD, ADR, CHANGELOG, runbook de cutover
```

## Comandos

| Comando              | O que faz                                                            |
| -------------------- | -------------------------------------------------------------------- |
| `npm run dev`        | servidor de desenvolvimento (http://localhost:3000)                  |
| `npm run build`      | build de produção                                                    |
| `npm run lint`       | ESLint                                                               |
| `npm run typecheck`  | `tsc --noEmit`                                                       |
| `npm test`           | Vitest (unidade e caracterização)                                    |
| `npm run test:e2e`   | Playwright (`--trace off` por padrão)                                |
| `npm run format`     | Prettier                                                             |
| `npm run db:types`   | gera `lib/supabase/database.types.ts` a partir do projeto linkado    |
| `npm run db:migrate` | aplica `supabase/migrations` no projeto linkado (`supabase db push`) |

Definição de pronto: `typecheck` + `lint` + `test` verdes, sem erro no console, tela conferida no preview em 1440px e, na área do cliente, também em 390px.

## Regras de design (PRD 8.2)

- **Contraste:** `violet-500` reprova para texto (3,0:1). Texto, links e botão primário usam `violet-700` (com texto branco). `violet-500` só para preenchimentos, foco, série principal de gráfico, aba ativa e badges com texto `ink-900`.
- **Tipografia:** Montserrat em toda a UI. Display (Good Times, hoje Orbitron) em CAIXA ALTA, tracking 0,04em, **só** em título de página (28–32px), números grandes de KPI, eyebrows (12px, tracking 0,14em, `violet-700`) e wordmark. Nunca em tabela, formulário ou texto corrido.
- **Escala:** H1 32 · H2 24 · H3 18 · corpo 14 · caption 12. `tabular-nums` em tabelas e KPIs.
- **Cantos:** cards e inputs 14px; painéis e modais 22px; botão primário e chips em pílula.
- **Sombras** quentes e sutis; `--shadow-violet` só no CTA principal da tela.
- **Gradiente** só no símbolo, no card de destaque do cliente e na tela de login. Nunca em botão ou fundo grande.
- **Ícones:** Lucide, traço 1,75, 20px inline e 24px em botões, `currentColor`.
- **Movimento:** 120ms hover, 220ms entradas, `--ease-out`, sem bounce; respeitar `prefers-reduced-motion`.
- **Voz:** PT-BR, "você", sem emoji na UI, sem exclamação em título.
- Toda tela tem **carregamento (skeleton), vazio (`EmptyState` com ação) e erro**.
- `"use client"` só onde houver interação.

## Regras de segurança (inegociáveis)

1. `SUPABASE_SERVICE_ROLE_KEY` só em código de servidor, em arquivo com `import "server-only"` (`lib/supabase/admin.ts`).
2. Nenhum segredo no client, em log ou em commit. `.env.local` está no `.gitignore`; variáveis documentadas em `.env.example`.
3. RLS em **todas** as tabelas. O papel `anon` não tem **nenhuma** policy; páginas públicas consultam pelo servidor e checam `public_share_enabled`.
4. Schema **só por migrations** em `supabase/migrations`. Nunca alterar o banco "na mão". Depois de cada migration: `npm run db:types` e advisors de segurança e performance do Supabase.
5. **Nunca** rodar SQL destrutivo (DELETE, DROP, TRUNCATE, UPDATE sem WHERE) no projeto de produção sem mostrar o SQL ao Diego e receber "ok" explícito. Ensaiar em staging.
6. Lógica de negócio do legado é portada **sem mudar comportamento**: testes de caracterização (Vitest) antes, refatoração só com testes verdes.
7. Quando o PRD for ambíguo ou conflitar com o legado/banco: **parar e perguntar** com opções. Não inventar regra de negócio.

## Fluxo de trabalho

- Fases do PRD seção 11. Cada fase: plano curto → ok do Diego → branch `feat/fN-nome` → commits pequenos → PR com checklist dos critérios de pronto e link do preview da Vercel.
- Ao fim de cada fase: atualizar `docs/CHANGELOG.md`, marcar o entregue no PRD e atualizar este arquivo.

## Notas técnicas (Next.js 16)

- Esta versão do Next tem mudanças incompatíveis: antes de usar uma API, ler `node_modules/next/dist/docs/` (ver `AGENTS.md`).
- O antigo `middleware.ts` agora é **`proxy.ts`** (raiz). Regras de navegação por papel ficam em `lib/auth/access.ts` (função pura, com testes).
- **Cache Components ligado:** `cookies()`, `headers()`, `params`, `searchParams`, `usePathname()` e `useParams()` são dados de request e precisam estar dentro de `<Suspense>` (ou de um `loading.tsx`). O layout nunca faz `await` da sessão no topo: componentes como `UserMenu` e `AdminNav` leem a sessão dentro de um `<Suspense>` próprio.
- Componentes (ex.: ícones do Lucide) não podem ser passados como prop de Server para Client Component. Passe uma chave e resolva no client (ver `NavMenu`).
- `components/ui/*` são do shadcn (new-york v4), baixados do GitHub oficial (o registry `ui.shadcn.com` não é acessível no ambiente de nuvem) e re-tematizados: hover usa o token `--hover` (violet-50), não o `--accent` cheio.
- Sessão: `lib/auth/session.ts` (`getSessionUser`, `requireUser`) é a Data Access Layer. Na F0 lê o login fake (`AUTH_MODE=fake`); na F1 passa a ler o Supabase Auth sem mudar quem chama.

## Estado atual

- F0 Fundação: entregue no PR `feat/f0-fundacao` (ver `docs/CHANGELOG.md`). Próxima: **F1 Dados e auth**, que depende do export do banco do Lovable.
- Legado: projeto Lovable "Vivaz Hub Client Connect" (`1bcacd75-0058-4b6f-9337-8434ee74c1a4`, HEAD `0c1937a`, 31/08/2026). O espelho `agenciavivaz/agenci-vivaz-core` parou em 14/05/2026 e não tem o código do Odoo; `legacy/` só entra quando a sincronização estiver em dia.
