import Link from "next/link";
import { Suspense } from "react";

import { ClientCompany } from "@/components/shell/client-company";
import { ClientBottomNav, ClientSideNav } from "@/components/shell/client-nav";
import { UserMenu, UserMenuSkeleton } from "@/components/shell/user-menu";
import { VivazLogo } from "@/components/vivaz/vivaz-logo";

/**
 * Área do cliente (PRD 7.5): mesmo design, navegação enxuta, mobile-first
 * (bottom nav no celular). O acesso por papel é decidido no proxy.ts.
 */
export default function ClientAreaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh">
      <header className="sticky top-0 z-20 border-b bg-card/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center gap-3 px-4 sm:px-6">
          <Link href="/area-cliente" aria-label="HuB Vivaz, início" className="shrink-0">
            <VivazLogo size={24} />
          </Link>
          <div className="flex min-w-0 flex-1 justify-center sm:justify-start">
            <Suspense fallback={null}>
              <ClientCompany />
            </Suspense>
          </div>
          <Suspense fallback={<UserMenuSkeleton />}>
            <UserMenu />
          </Suspense>
        </div>
      </header>
      <div className="mx-auto flex max-w-[1200px] gap-8 px-4 pt-6 pb-28 sm:px-6 md:pb-10">
        <aside className="hidden w-56 shrink-0 md:block">
          <div className="sticky top-20">
            <ClientSideNav />
          </div>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
      <ClientBottomNav />
    </div>
  );
}
