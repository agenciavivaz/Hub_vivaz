import { BookOpen } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Trilhas" };

export default function EducacaoPage() {
  return (
    <ComingSoon
      eyebrow="Trilhas e processos"
      title="Trilhas"
      description="Biblioteca e Playbook SDR."
      phase="F6"
      icon={BookOpen}
    />
  );
}
