import { BarChart3 } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";

export const metadata: Metadata = { title: "Performance" };

export default function ClientPerformancePage() {
  return (
    <EmptyState
      icon={BarChart3}
      title="Performance: em construção"
      description="Meta Ads, funil do CRM e metas versus realizado. Chega na F4."
    />
  );
}
