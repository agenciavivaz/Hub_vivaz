import { BookOpen } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";

export const metadata: Metadata = { title: "Trilhas" };

export default function ClientTrainingPage() {
  return (
    <EmptyState
      icon={BookOpen}
      title="Trilhas: em construção"
      description="Conteúdos e processos deste cliente. Chega na F6."
    />
  );
}
