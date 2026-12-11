import { FilePenLine } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";

export const metadata: Metadata = { title: "Ata" };

/**
 * Editor único de ata (PRD 7.3), evolução do v3. Aceita UUID ou slug da
 * reunião. Atas v1/v2 abrem no visualizador legado. Entra na F3.
 */
export default function MeetingEditorPage() {
  return (
    <EmptyState
      icon={FilePenLine}
      title="Editor de ata: em construção"
      description="Editor único com seções, autosave e plano de ação para atividades. Chega na F3."
    />
  );
}
