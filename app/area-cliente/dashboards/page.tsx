import { LayoutDashboard } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Dashboards" };

export default function ClientDashboardsPage() {
  return (
    <ComingSoon
      eyebrow="Resultados"
      title="Dashboards"
      description="Seus painéis de acompanhamento."
      phase="F4"
      icon={LayoutDashboard}
    />
  );
}
