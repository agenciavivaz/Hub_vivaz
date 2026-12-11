import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Cabeçalho de página: eyebrow + título display + ações (PRD 8.3). */
export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="min-w-0 space-y-2">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="font-display-caps text-[1.75rem] leading-tight text-ink-900 sm:text-h1">{title}</h1>
        {description && <p className="max-w-2xl text-body text-ink-500">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
