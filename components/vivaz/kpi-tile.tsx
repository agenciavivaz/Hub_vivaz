import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** Número como protagonista: valor em display, unidade menor, legenda curta (PRD 8.2). */
export function KpiTile({
  label,
  value,
  unit,
  hint,
  icon: Icon,
  className,
}: {
  label: string;
  value: string;
  unit?: string;
  hint?: string;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div className={cn("rounded-md border bg-card p-5 shadow-sm", className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-caption font-medium text-ink-500">{label}</p>
        {Icon && <Icon aria-hidden className="size-5 text-violet-700" strokeWidth={1.75} />}
      </div>
      <p className="mt-3 flex items-baseline gap-1.5 tabular-nums">
        <span className="font-display-caps text-[1.75rem] leading-none text-ink-900">{value}</span>
        {unit && <span className="text-caption font-medium text-ink-500">{unit}</span>}
      </p>
      {hint && <p className="mt-2 text-caption text-ink-500">{hint}</p>}
    </div>
  );
}
