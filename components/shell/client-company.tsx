import { Building2 } from "lucide-react";

import { getSessionUser } from "@/lib/auth/session";

/**
 * Empresa do cliente logado. Com mais de um vínculo vira seletor (PRD 7.5, F4).
 * Lê a sessão: sempre dentro de <Suspense>.
 */
export async function ClientCompany() {
  const user = await getSessionUser();
  if (!user?.clientName) return null;
  return (
    <span className="inline-flex min-w-0 items-center gap-2 rounded-pill border bg-ink-50 px-3 py-1 text-caption font-medium text-ink-700">
      <Building2 aria-hidden className="size-4 shrink-0 text-violet-700" strokeWidth={1.75} />
      <span className="truncate">{user.clientName}</span>
    </span>
  );
}
