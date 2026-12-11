import { LayoutGrid } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";

export const metadata: Metadata = { title: "Visão geral" };

export default function ClientOverviewPage() {
  return (
    <EmptyState
      icon={LayoutGrid}
      title="Visão geral: em construção"
      description="Resumo, KPIs, próximos passos do último plano de ação e timeline. Chega na F2."
    />
  );
}
