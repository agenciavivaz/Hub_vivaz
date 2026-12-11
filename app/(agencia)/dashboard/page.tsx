import {
  AlarmClock,
  Building2,
  CalendarDays,
  CircleDollarSign,
  HeartPulse,
  ReceiptText,
  Sun,
} from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";
import { KpiTile } from "@/components/vivaz/kpi-tile";
import { PageHeader } from "@/components/vivaz/page-header";
import { SectionCard } from "@/components/vivaz/section-card";

export const metadata: Metadata = { title: "Início" };

/** Cockpit da agência (PRD 7.1). F0: estrutura; os números chegam na F2. */
export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Cockpit da agência"
        title="Início"
        description="Seu dia, a saúde da carteira e o que precisa de atenção."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiTile label="Clientes ativos" value="—" icon={Building2} hint="Disponível na F2" />
        <KpiTile label="MRR" value="—" unit="R$" icon={CircleDollarSign} hint="Soma dos fees ativos" />
        <KpiTile label="Atividades atrasadas" value="—" icon={AlarmClock} hint="Disponível na F2" />
        <KpiTile label="Reuniões na semana" value="—" icon={CalendarDays} hint="Disponível na F2" />
        <KpiTile label="Cobranças vencidas" value="—" icon={ReceiptText} hint="Disponível na F2" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <SectionCard title="Meu dia" description="Atividades de hoje e atrasadas, e as reuniões do dia.">
          <EmptyState
            icon={Sun}
            title="Nada por aqui ainda"
            description="Quando os dados forem migrados, suas atividades e reuniões aparecem aqui."
            className="border-0 py-10"
          />
        </SectionCard>
        <SectionCard title="Saúde da carteira" description="Score de 0 a 100 por cliente, com os motivos.">
          <EmptyState
            icon={HeartPulse}
            title="Sem clientes para avaliar"
            description="O score de saúde é calculado na F2."
            className="border-0 py-10"
          />
        </SectionCard>
      </div>
    </>
  );
}
