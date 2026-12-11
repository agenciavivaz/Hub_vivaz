"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

import { SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { ADMIN_NAV, AGENCY_NAV, isActivePath } from "@/lib/navigation";

const MENUS = { agency: AGENCY_NAV, admin: ADMIN_NAV } as const;

/**
 * Itens da sidebar com estado ativo pela URL. Recebe o nome do menu, e não os
 * itens: ícones são componentes e não podem cruzar do servidor para o client.
 */
export function NavMenu({ menu }: { menu: keyof typeof MENUS }) {
  // Em rotas dinâmicas a URL é dado de request: fallback sem item ativo.
  return (
    <Suspense fallback={<NavMenuItems menu={menu} pathname={null} />}>
      <NavMenuWithPathname menu={menu} />
    </Suspense>
  );
}

function NavMenuWithPathname({ menu }: { menu: keyof typeof MENUS }) {
  return <NavMenuItems menu={menu} pathname={usePathname()} />;
}

function NavMenuItems({ menu, pathname }: { menu: keyof typeof MENUS; pathname: string | null }) {
  const items = MENUS[menu];
  return (
    <SidebarMenu>
      {items.map((item) => {
        const active = pathname !== null && isActivePath(pathname, item.href);
        return (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={active}
              tooltip={item.label}
              className="h-9 data-[active=true]:font-semibold data-[active=true]:text-violet-700"
            >
              <Link href={item.href} aria-current={active ? "page" : undefined}>
                <item.icon aria-hidden strokeWidth={1.75} />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
            {item.disabled && <SidebarMenuBadge>em breve</SidebarMenuBadge>}
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}
