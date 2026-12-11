import { Grid3x3 } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Matriz Inside Sales" };

export default function FerramentasMatrizInsideSalesPage() {
  return (
    <ComingSoon
      eyebrow="Ferramentas"
      title="Matriz Inside Sales"
      phase="F6"
      icon={Grid3x3}
      back={{ label: "Voltar para Ferramentas", href: "/ferramentas" }}
    />
  );
}
