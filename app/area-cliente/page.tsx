import { BellRing, CalendarDays, ClipboardCheck, TrendingUp } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";
import { KpiTile } from "@/components/vivaz/kpi-tile";
import { PageHeader } from "@/components/vivaz/page-header";
import { SectionCard } from "@/components/vivaz/section-card";

export const metadata: Metadata = { title: "Início" };

/** Início da área do cliente (PRD 7.5). F0: estrutura; os dados chegam na F4. */
export default function ClientHomePage() {
  return (
    <>
      <PageHeader
        eyebrow="Sua parceria com a Vivaz"
        title="Início"
        description="O que precisa de você, a última reunião e os números do mês."
      />
      <SectionCard
        title="O que precisa de você"
        description="Aprovações pendentes e atividades sob sua responsabilidade."
        className="mb-6"
      >
        <EmptyState
          icon={BellRing}
          title="Tudo em dia"
          description="Quando houver algo para aprovar ou responder, aparece aqui."
          className="border-0 py-8"
        />
      </SectionCard>
      <div className="grid gap-4 sm:grid-cols-3">
        <KpiTile label="Investimento no mês" value="—" unit="R$" icon={TrendingUp} />
        <KpiTile label="Leads no mês" value="—" icon={ClipboardCheck} />
        <KpiTile label="Próxima reunião" value="—" icon={CalendarDays} />
      </div>
    </>
  );
}
