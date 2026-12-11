import { CheckSquare } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Atividades" };

export default function AtividadesPage() {
  return (
    <ComingSoon
      eyebrow="Todas as contas"
      title="Atividades"
      description="Lista, kanban e calendário de todas as atividades."
      phase="F3"
      icon={CheckSquare}
    />
  );
}
