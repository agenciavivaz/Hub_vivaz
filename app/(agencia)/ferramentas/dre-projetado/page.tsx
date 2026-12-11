import { FileSpreadsheet } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "DRE Projetado" };

export default function FerramentasDreProjetadoPage() {
  return (
    <ComingSoon
      eyebrow="Ferramentas"
      title="DRE Projetado"
      phase="F6"
      icon={FileSpreadsheet}
      back={{ label: "Voltar para Ferramentas", href: "/ferramentas" }}
    />
  );
}
