import { Building2 } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Clientes" };

export default function ClientesPage() {
  return (
    <ComingSoon
      eyebrow="Carteira"
      title="Clientes"
      description="Busca, filtros, saúde e cadastro de clientes."
      phase="F2"
      icon={Building2}
    />
  );
}
