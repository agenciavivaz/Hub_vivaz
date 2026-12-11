import { cn } from "@/lib/utils";

/** Grupos de status padronizados (PRD 6.3). */
export const STATUS_GROUPS = ["todo", "doing", "review", "blocked", "done", "cancelled"] as const;
export type StatusGroup = (typeof STATUS_GROUPS)[number];

export const STATUS_GROUP_LABELS: Record<StatusGroup, string> = {
  todo: "A fazer",
  doing: "Em andamento",
  review: "Em revisão",
  blocked: "Bloqueada",
  done: "Concluída",
  cancelled: "Cancelada",
};

/* Cores do PRD 8.3. O texto fica sempre em ink para manter contraste AA. */
const STYLES: Record<StatusGroup, { dot: string; pill: string }> = {
  todo: { dot: "bg-ink-300", pill: "bg-ink-100 text-ink-700" },
  doing: { dot: "bg-info", pill: "bg-info/12 text-ink-900" },
  review: { dot: "bg-warning", pill: "bg-warning/18 text-ink-900" },
  blocked: { dot: "bg-danger", pill: "bg-danger/12 text-ink-900" },
  done: { dot: "bg-success", pill: "bg-success/15 text-ink-900" },
  cancelled: { dot: "bg-ink-300", pill: "bg-ink-100 text-ink-500 line-through" },
};

/** `label` mostra a etapa específica (ex.: "Briefing"); a cor vem do grupo. */
export function StatusPill({
  group,
  label,
  className,
}: {
  group: StatusGroup;
  label?: string;
  className?: string;
}) {
  const style = STYLES[group];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-2.5 py-0.5 text-caption font-medium whitespace-nowrap",
        style.pill,
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", style.dot)} />
      {label ?? STATUS_GROUP_LABELS[group]}
    </span>
  );
}
