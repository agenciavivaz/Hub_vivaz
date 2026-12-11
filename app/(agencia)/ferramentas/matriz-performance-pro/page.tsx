import { Gauge } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Matriz Performance Pro" };

export default function FerramentasMatrizPerformanceProPage() {
  return (
    <ComingSoon
      eyebrow="Ferramentas"
      title="Matriz Performance Pro"
      phase="F6"
      icon={Gauge}
      back={{ label: "Voltar para Ferramentas", href: "/ferramentas" }}
    />
  );
}
