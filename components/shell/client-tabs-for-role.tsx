import { Suspense } from "react";

import { getSessionUser } from "@/lib/auth/session";

import { ClientTabs } from "./client-tabs";

/** Abas da Cliente 360° conforme o papel: Acessos e Integrações só para o admin. */
export function ClientTabsForRole() {
  return (
    <Suspense fallback={<div aria-hidden className="h-10 border-b" />}>
      <ClientTabsWithSession />
    </Suspense>
  );
}

async function ClientTabsWithSession() {
  const user = await getSessionUser();
  return <ClientTabs showAdminTabs={user?.role === "admin"} />;
}
