import { SidebarGroup, SidebarGroupContent, SidebarGroupLabel } from "@/components/ui/sidebar";
import { getSessionUser } from "@/lib/auth/session";

import { NavMenu } from "./nav-menu";

/** Lê a sessão: sempre dentro de <Suspense>. Colaboradores não veem este grupo. */
export async function AdminNav() {
  const user = await getSessionUser();
  if (user?.role !== "admin") return null;
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Administração</SidebarGroupLabel>
      <SidebarGroupContent>
        <NavMenu menu="admin" />
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
