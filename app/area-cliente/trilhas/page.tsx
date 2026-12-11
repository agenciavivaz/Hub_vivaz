import { BookOpen } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Trilhas" };

export default function ClientTrilhasPage() {
  return (
    <ComingSoon
      eyebrow="Conhecimento"
      title="Trilhas"
      description="Conteúdos e processos para o seu time."
      phase="F6"
      icon={BookOpen}
    />
  );
}
