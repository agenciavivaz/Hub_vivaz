"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, Suspense } from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { SEGMENT_LABELS } from "@/lib/navigation";

function labelFor(segment: string): string {
  return SEGMENT_LABELS[segment] ?? decodeURIComponent(segment);
}

/** Breadcrumb derivado da URL. Segmentos dinâmicos (slug) aparecem como estão até a F2. */
export function Breadcrumbs({ rootLabel = "Início" }: { rootLabel?: string }) {
  return (
    <Suspense fallback={<span aria-hidden className="block h-4 w-40 animate-pulse rounded-xs bg-ink-100" />}>
      <BreadcrumbsWithPathname rootLabel={rootLabel} />
    </Suspense>
  );
}

function BreadcrumbsWithPathname({ rootLabel }: { rootLabel: string }) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length <= 1) {
    return (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbPage>{segments[0] ? labelFor(segments[0]) : rootLabel}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    );
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {segments.map((segment, index) => {
          const href = `/${segments.slice(0, index + 1).join("/")}`;
          const isLast = index === segments.length - 1;
          return (
            <Fragment key={href}>
              {index > 0 && <BreadcrumbSeparator className="hidden sm:block" />}
              <BreadcrumbItem className={isLast ? undefined : "hidden sm:inline-flex"}>
                {isLast ? (
                  <BreadcrumbPage className="max-w-48 truncate">{labelFor(segment)}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={href}>{labelFor(segment)}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
