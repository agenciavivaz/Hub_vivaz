import { BarChart3 } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Performance" };

export default function ClientPerformancePage() {
  return (
    <ComingSoon
      eyebrow="Resultados"
      title="Performance"
      description="Mídia e funil de vendas."
      phase="F4"
      icon={BarChart3}
    />
  );
}
