import { Tag } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Precificação Mercado Livre" };

export default function FerramentasPrecificacaoMercadoLivrePage() {
  return (
    <ComingSoon
      eyebrow="Ferramentas"
      title="Precificação Mercado Livre"
      phase="F6"
      icon={Tag}
      back={{ label: "Voltar para Ferramentas", href: "/ferramentas" }}
    />
  );
}
