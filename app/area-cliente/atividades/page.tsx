import { CheckSquare } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Atividades" };

export default function ClientAtividadesPage() {
  return (
    <ComingSoon
      eyebrow="Sua parceria"
      title="Atividades"
      description="O que está em andamento e o que precisa de você."
      phase="F4"
      icon={CheckSquare}
    />
  );
}
