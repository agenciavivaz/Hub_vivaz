import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { VivazLogo } from "./vivaz-logo";

/** Página pública simples (sem sidebar), com CTA discreto para o HuB (PRD 7.3). */
export function PublicMessage({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-xl border bg-card p-8 text-center shadow-md">
        <span className="mx-auto flex size-12 items-center justify-center rounded-pill bg-violet-50 text-violet-700">
          <Icon aria-hidden className="size-6" strokeWidth={1.75} />
        </span>
        <h1 className="mt-4 text-h2 font-semibold text-ink-900">{title}</h1>
        <p className="mt-2 text-ink-500">{description}</p>
        {children}
      </div>
      <Link
        href="/auth"
        className="mt-8 inline-flex items-center gap-2 text-caption text-ink-500 hover:text-violet-700"
      >
        <VivazLogo size={18} showWordmark={false} />
        Acessar o HuB
      </Link>
    </main>
  );
}
