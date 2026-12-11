/**
 * Login fake da F0: só existe para navegar pelo shell antes de o Supabase
 * estar ligado. Ativo apenas com AUTH_MODE=fake. Sai na F1 (Supabase Auth).
 *
 * Fica fora de `server-only` porque o `proxy.ts` também lê o nome do cookie e
 * o papel; não há nenhum segredo aqui.
 */
import { isRole, type Role } from "./access";

export const FAKE_ROLE_COOKIE = "hub_fake_role";

export function isFakeAuthEnabled(): boolean {
  return process.env.AUTH_MODE === "fake";
}

export function parseFakeRole(value: string | undefined): Role | null {
  return isRole(value) ? value : null;
}

export type SessionUser = {
  role: Role;
  name: string;
  email: string;
  /** Nome do cliente para o papel `client` (seletor de empresa). */
  clientName?: string;
};

/** Usuários genéricos: o preview é acessível por link, então nada de nomes reais. */
export const FAKE_USERS: Record<Role, SessionUser> = {
  admin: { role: "admin", name: "Admin de teste", email: "admin@exemplo.com" },
  collaborator: {
    role: "collaborator",
    name: "Colaboradora de teste",
    email: "colaboradora@exemplo.com",
  },
  client: {
    role: "client",
    name: "Cliente de teste",
    email: "cliente@exemplo.com",
    clientName: "Empresa de teste",
  },
};

export const ROLE_LABELS: Record<Role, string> = {
  admin: "Administrador",
  collaborator: "Colaborador",
  client: "Cliente",
};
