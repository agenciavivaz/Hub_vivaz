import { CheckSquare } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";

export const metadata: Metadata = { title: "Atividades" };

export default function ClientTasksPage() {
  return (
    <EmptyState
      icon={CheckSquare}
      title="Atividades: em construção"
      description="Lista, kanban e calendário deste cliente. Chega na F3."
    />
  );
}
