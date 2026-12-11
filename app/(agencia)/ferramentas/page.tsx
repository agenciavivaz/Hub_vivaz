import { Wrench } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Ferramentas" };

export default function FerramentasPage() {
  return (
    <ComingSoon
      eyebrow="Diagnóstico e planejamento"
      title="Ferramentas"
      description="Projeções, matrizes, precificação e DRE."
      phase="F6"
      icon={Wrench}
    />
  );
}
