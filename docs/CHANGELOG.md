# Changelog

Formato: uma seção por fase do PRD (seção 11), da mais recente para a mais antiga.

## F0 Fundação (11/12/2026)

### Entregue
- **Projeto:** Next.js 16.5 (App Router, Cache Components, TypeScript strict com `noUncheckedIndexedAccess`), Tailwind CSS 4, ESLint e Prettier.
- **Design system Vivaz:** tokens do PRD 8.1 em `app/globals.css`, mapeados no Tailwind e no shadcn/ui (new-york v4) re-tematizado. Montserrat na UI e Orbitron no display (até a Good Times licenciada). Utilitários `font-display-caps`, `eyebrow` e `bg-grad-violet`.
- **Componentes de marca** (`components/vivaz`): `VivazLogo`, `PageHeader`, `KpiTile`, `StatusPill` (cores por `status_group`), `EmptyState`, `SectionCard`, `PageSkeleton`, `ErrorState`, `ComingSoon` e `PublicMessage`.
- **Shell da agência:** sidebar recolhível (seletor de cliente, menu, grupo Administração só para admin), topbar com breadcrumb, busca ⌘K (lugar reservado), sino e menu da conta.
- **Área do cliente:** navegação lateral no desktop e bottom nav com "Mais" no celular.
- **Rotas:** todas as do Apêndice A do PRD existem, cada uma com carregamento, erro e estado vazio. A Cliente 360° tem abas com URL própria. `/area-cliente/atas` redireciona (308) para `/area-cliente/reunioes`.
- **Acesso por papel** no `proxy.ts` (ex-middleware), com regras puras em `lib/auth/access.ts`: os links públicos `/reunioes/:token` e `/atividades/:token` abrem sem login; `/reunioes` e `/atividades` (visões globais) exigem login.
- **Login fake** (`AUTH_MODE=fake`) com três perfis de teste, só para navegar no preview. Sai na F1.
- **Supabase:** esqueleto de `lib/supabase/{server,client,proxy,admin}.ts` (o `admin.ts` com `server-only`), validação de env com zod e `supabase init` (`supabase/config.jsonc`). O `supabase link` fica para a F1.
- **Qualidade:** Vitest (35 testes das regras de acesso), Playwright (navegação por papel em 1440px e no celular, sem erro no console) e GitHub Actions rodando lint, typecheck, testes, formatação, build e E2E.
- **Segurança:** headers básicos (nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy, HSTS). `.env*` fora do git; `.env.example` documentado.

### Pendente para a F1
- Importar o legado em `legacy/` quando o espelho do GitHub estiver em dia com o Lovable.
- Ligar o Supabase (`supabase link`) e trocar o login fake pelo Supabase Auth.
