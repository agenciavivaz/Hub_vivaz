import { Calculator } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Precificação de Produto" };

export default function FerramentasPrecificacaoProdutoPage() {
  return (
    <ComingSoon
      eyebrow="Ferramentas"
      title="Precificação de Produto"
      phase="F6"
      icon={Calculator}
      back={{ label: "Voltar para Ferramentas", href: "/ferramentas" }}
    />
  );
}
