import { LayoutDashboard } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";

export const metadata: Metadata = { title: "Dashboards" };

export default function ClientDashboardsPage() {
  return (
    <EmptyState
      icon={LayoutDashboard}
      title="Dashboards: em construção"
      description="Painéis incorporados (Reportei, CRM, Analytics). Chega na F4."
    />
  );
}
