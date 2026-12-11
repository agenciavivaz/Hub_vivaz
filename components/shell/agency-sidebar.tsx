import Link from "next/link";
import { Suspense } from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenuSkeleton,
  SidebarRail,
} from "@/components/ui/sidebar";
import { VivazLogo } from "@/components/vivaz/vivaz-logo";

import { AdminNav } from "./admin-nav";
import { ClientSwitcher } from "./client-switcher";
import { NavMenu } from "./nav-menu";

export function AgencySidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="gap-3 p-3">
        <Link
          href="/dashboard"
          className="flex h-10 items-center px-1.5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
          aria-label="HuB Vivaz, início"
        >
          <VivazLogo className="group-data-[collapsible=icon]:hidden" />
          <VivazLogo
            showWordmark={false}
            size={24}
            className="hidden group-data-[collapsible=icon]:inline-flex"
          />
        </Link>
        <ClientSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <NavMenu menu="agency" />
          </SidebarGroupContent>
        </SidebarGroup>
        <Suspense
          fallback={
            <SidebarGroup>
              <SidebarMenuSkeleton showIcon />
              <SidebarMenuSkeleton showIcon />
            </SidebarGroup>
          }
        >
          <AdminNav />
        </Suspense>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
