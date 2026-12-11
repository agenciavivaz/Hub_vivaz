import { Construction, type LucideIcon } from "lucide-react";

import { EmptyState } from "./empty-state";
import { PageHeader } from "./page-header";

/**
 * Página em construção (F0). Cada rota do Apêndice A do PRD existe e mostra
 * em que fase será entregue.
 */
export function ComingSoon({
  eyebrow,
  title,
  description,
  phase,
  icon = Construction,
  back,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  phase: string;
  icon?: LucideIcon;
  back?: { label: string; href: string };
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <EmptyState
        icon={icon}
        title="Em construção"
        description={`Esta tela chega na ${phase}. A estrutura e a navegação já estão prontas.`}
        action={back}
      />
    </>
  );
}
