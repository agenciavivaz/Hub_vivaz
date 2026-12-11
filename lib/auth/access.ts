/**
 * Regras de acesso por rota (PRD seção 4). Função pura: usada pelo `proxy.ts`
 * e coberta por testes. A autorização de dados continua sendo da RLS e de cada
 * Server Action; isto só decide para onde a navegação vai.
 */

export const ROLES = ["admin", "collaborator", "client"] as const;
export type Role = (typeof ROLES)[number];

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

export function isAgencyRole(role: Role): boolean {
  return role === "admin" || role === "collaborator";
}

/** Página inicial de cada papel depois do login. */
export function homeForRole(role: Role): string {
  return isAgencyRole(role) ? "/dashboard" : "/area-cliente";
}

type Area = "public" | "agency" | "admin" | "client";

const AGENCY_PREFIXES = [
  "/dashboard",
  "/clientes",
  "/financeiro",
  "/educacao",
  "/ferramentas",
  "/notificacoes",
] as const;
const ADMIN_PREFIXES = ["/usuarios", "/configuracoes"] as const;

/**
 * Abas da Cliente 360° só do admin: o colaborador não gerencia usuários nem
 * integrações (PRD seção 4).
 */
export const ADMIN_CLIENT_TABS = ["acessos", "integracoes"] as const;
const ADMIN_CLIENT_TAB_PATTERN = new RegExp(`^/clientes/[^/]+/(${ADMIN_CLIENT_TABS.join("|")})(/|$)`);

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/**
 * `/reunioes` e `/atividades` são a visão global (autenticada), mas
 * `/reunioes/:token` e `/atividades/:token` são links públicos que já
 * circulam no WhatsApp e precisam continuar abrindo sem login.
 */
export function areaForPath(pathname: string): Area {
  if (pathname === "/reunioes" || pathname === "/atividades") return "agency";
  if (ADMIN_PREFIXES.some((p) => matchesPrefix(pathname, p))) return "admin";
  if (ADMIN_CLIENT_TAB_PATTERN.test(pathname)) return "admin";
  if (AGENCY_PREFIXES.some((p) => matchesPrefix(pathname, p))) return "agency";
  if (matchesPrefix(pathname, "/area-cliente")) return "client";
  return "public";
}

export type AccessDecision = { type: "allow" } | { type: "redirect"; to: string };

export function decideAccess(pathname: string, role: Role | null): AccessDecision {
  const area = areaForPath(pathname);

  if (area === "public") {
    if (role && (pathname === "/auth" || pathname === "/")) {
      return { type: "redirect", to: homeForRole(role) };
    }
    return { type: "allow" };
  }

  if (!role) {
    return { type: "redirect", to: `/auth?next=${encodeURIComponent(pathname)}` };
  }

  switch (area) {
    case "admin":
      return role === "admin" ? { type: "allow" } : { type: "redirect", to: homeForRole(role) };
    case "agency":
      return isAgencyRole(role) ? { type: "allow" } : { type: "redirect", to: homeForRole(role) };
    case "client":
      return role === "client" ? { type: "allow" } : { type: "redirect", to: homeForRole(role) };
  }
}

/** Só aceita destinos internos depois do login (evita open redirect). */
export function safeNextPath(next: string | null | undefined, role: Role): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) {
    return homeForRole(role);
  }
  const decision = decideAccess(next.split("?")[0] ?? next, role);
  return decision.type === "allow" ? next : homeForRole(role);
}
