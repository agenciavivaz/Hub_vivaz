"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { Suspense } from "react";

import { CLIENT_TABS } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * Abas da Cliente 360° com URL própria (/clientes/setima/reunioes, não ?tab=).
 * O slug é dado de request: tudo que lê a URL fica dentro de <Suspense>.
 */
export function ClientTabs({ showAdminTabs }: { showAdminTabs: boolean }) {
  return (
    <Suspense fallback={<div aria-hidden className="h-10 border-b" />}>
      <ClientTabsWithParams showAdminTabs={showAdminTabs} />
    </Suspense>
  );
}

function ClientTabsWithParams({ showAdminTabs }: { showAdminTabs: boolean }) {
  const { slug } = useParams<{ slug: string }>();
  const pathname = usePathname();
  const base = `/clientes/${slug}`;

  return (
    <nav aria-label="Seções do cliente" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex min-w-max gap-1 border-b">
        {CLIENT_TABS.filter((tab) => showAdminTabs || !("adminOnly" in tab)).map((tab) => {
          const href = tab.segment ? `${base}/${tab.segment}` : base;
          const active = tab.segment
            ? pathname === href || pathname.startsWith(`${href}/`)
            : pathname === base;
          return (
            <li key={tab.label}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-10 items-center px-3 text-body font-medium text-ink-500 transition-colors duration-[var(--dur-fast)] hover:text-ink-900",
                  active &&
                    "text-violet-700 after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-pill after:bg-violet-500",
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Nome provisório a partir do slug, até a F2 ler o cliente do banco. */
export function ClientSlugTitle() {
  return (
    <Suspense
      fallback={<span aria-hidden className="inline-block h-6 w-40 animate-pulse rounded-xs bg-ink-100" />}
    >
      <SlugText />
    </Suspense>
  );
}

function SlugText() {
  const { slug } = useParams<{ slug: string }>();
  return <>{decodeURIComponent(slug).replace(/-/g, " ")}</>;
}

export function ClientSlugInitial() {
  return (
    <Suspense fallback={null}>
      <SlugInitial />
    </Suspense>
  );
}

function SlugInitial() {
  const { slug } = useParams<{ slug: string }>();
  return <span aria-hidden>{decodeURIComponent(slug).charAt(0).toUpperCase()}</span>;
}
