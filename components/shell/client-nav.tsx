"use client";

import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CLIENT_BOTTOM_NAV_COUNT, CLIENT_NAV, isActivePath, type NavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

function ItemLink({
  item,
  active,
  onNavigate,
  className,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  if (item.disabled) {
    return (
      <span
        aria-disabled="true"
        className={cn(
          "flex cursor-not-allowed items-center gap-3 rounded-sm px-3 py-2 text-ink-300",
          className,
        )}
      >
        <item.icon aria-hidden className="size-5" strokeWidth={1.75} />
        <span className="flex-1">{item.label}</span>
        <span className="rounded-pill bg-ink-100 px-2 py-0.5 text-caption text-ink-500">em breve</span>
      </span>
    );
  }
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-sm px-3 py-2 text-ink-700 transition-colors duration-[var(--dur-fast)] hover:bg-hover hover:text-ink-900",
        active && "bg-violet-50 font-semibold text-violet-700",
        className,
      )}
    >
      <item.icon aria-hidden className="size-5" strokeWidth={1.75} />
      {item.label}
    </Link>
  );
}

/** Navegação lateral da área do cliente (desktop). */
export function ClientSideNav() {
  // Em rotas dinâmicas a URL é dado de request: fallback sem item ativo.
  return (
    <Suspense fallback={<SideNavItems pathname={null} />}>
      <SideNavWithPathname />
    </Suspense>
  );
}

function SideNavWithPathname() {
  return <SideNavItems pathname={usePathname()} />;
}

function SideNavItems({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="Área do cliente" className="flex flex-col gap-1">
      {CLIENT_NAV.map((item) => (
        <ItemLink
          key={item.href}
          item={item}
          active={pathname !== null && isActivePath(pathname, item.href)}
        />
      ))}
    </nav>
  );
}

/** Bottom nav do celular: 4 itens + "Mais" (o cliente abre pelo WhatsApp, PRD 8.3). */
export function ClientBottomNav() {
  return (
    <Suspense fallback={<BottomNavItems pathname={null} />}>
      <BottomNavWithPathname />
    </Suspense>
  );
}

function BottomNavWithPathname() {
  return <BottomNavItems pathname={usePathname()} />;
}

function BottomNavItems({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const main = CLIENT_NAV.slice(0, CLIENT_BOTTOM_NAV_COUNT);
  const more = CLIENT_NAV.slice(CLIENT_BOTTOM_NAV_COUNT);
  const isActive = (href: string) => pathname !== null && isActivePath(pathname, href);
  const moreActive = more.some((item) => isActive(item.href));

  return (
    <nav
      aria-label="Área do cliente"
      className="fixed inset-x-0 bottom-0 z-30 border-t bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-5">
        {main.map((item) => {
          const active = isActive(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-[0.7rem] font-medium text-ink-500",
                  active && "text-violet-700",
                )}
              >
                <item.icon aria-hidden className="size-6" strokeWidth={1.75} />
                {item.label}
              </Link>
            </li>
          );
        })}
        <li>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className={cn(
                "flex h-16 w-full flex-col items-center justify-center gap-1 text-[0.7rem] font-medium text-ink-500",
                moreActive && "text-violet-700",
              )}
            >
              <MoreHorizontal aria-hidden className="size-6" strokeWidth={1.75} />
              Mais
            </SheetTrigger>
            <SheetContent side="bottom" className="rounded-t-[var(--r-lg)] pb-8">
              <SheetHeader>
                <SheetTitle>Mais</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                {more.map((item) => (
                  <ItemLink
                    key={item.href}
                    item={item}
                    active={isActive(item.href)}
                    onNavigate={() => setOpen(false)}
                  />
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </li>
      </ul>
    </nav>
  );
}
