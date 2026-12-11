import { TrendingUp } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Projeção de faturamento" };

export default function FerramentasProjecaoPage() {
  return (
    <ComingSoon
      eyebrow="Ferramentas"
      title="Projeção de faturamento"
      phase="F6"
      icon={TrendingUp}
      back={{ label: "Voltar para Ferramentas", href: "/ferramentas" }}
    />
  );
}
