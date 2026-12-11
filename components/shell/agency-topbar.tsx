import Link from "next/link";
import { Suspense } from "react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { NOTIFICATIONS_HREF, NotificationsIcon } from "@/lib/navigation";

import { Breadcrumbs } from "./breadcrumbs";
import { SearchButton } from "./search-button";
import { UserMenu, UserMenuSkeleton } from "./user-menu";

export function AgencyTopbar() {
  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-card/90 px-3 backdrop-blur sm:px-4">
      <SidebarTrigger className="-ml-1" aria-label="Recolher ou expandir menu" />
      <Separator orientation="vertical" className="mr-1 data-[orientation=vertical]:h-5" />
      <div className="min-w-0 flex-1">
        <Breadcrumbs />
      </div>
      <SearchButton />
      <Button asChild variant="ghost" size="icon" className="rounded-pill" aria-label="Notificações">
        <Link href={NOTIFICATIONS_HREF}>
          <NotificationsIcon aria-hidden className="size-5" strokeWidth={1.75} />
        </Link>
      </Button>
      <Suspense fallback={<UserMenuSkeleton />}>
        <UserMenu />
      </Suspense>
    </header>
  );
}
