import { ShoppingCart } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Matriz E-commerce" };

export default function FerramentasMatrizEcommercePage() {
  return (
    <ComingSoon
      eyebrow="Ferramentas"
      title="Matriz E-commerce"
      phase="F6"
      icon={ShoppingCart}
      back={{ label: "Voltar para Ferramentas", href: "/ferramentas" }}
    />
  );
}
