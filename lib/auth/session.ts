import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import type { Role } from "./access";
import {
  FAKE_ROLE_COOKIE,
  FAKE_USERS,
  isFakeAuthEnabled,
  parseFakeRole,
  type SessionUser,
} from "./fake-session";

/**
 * Data Access Layer da sessão. Na F0 lê o cookie do login fake; na F1 passa a
 * ler o Supabase Auth (`lib/supabase/server.ts`) sem mudar quem chama.
 *
 * Lê `cookies()`, então quem chamar precisa estar dentro de um `<Suspense>`
 * (Cache Components).
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  if (!isFakeAuthEnabled()) return null;
  const role = parseFakeRole((await cookies()).get(FAKE_ROLE_COOKIE)?.value);
  return role ? FAKE_USERS[role] : null;
}

/** Garante sessão (e, opcionalmente, papel) dentro de Server Components e Actions. */
export async function requireUser(allowed?: readonly Role[]): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect("/auth");
  if (allowed && !allowed.includes(user.role)) redirect("/auth");
  return user;
}
