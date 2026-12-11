import { CheckSquare } from "lucide-react";
import type { Metadata } from "next";

import { PublicMessage } from "@/components/vivaz/public-message";

export const metadata: Metadata = { title: "Atividade compartilhada" };

/** Atividade pública (/atividades/[slug | share_token]). Entra na F3. */
export default function SharedTaskPage() {
  return (
    <PublicMessage
      icon={CheckSquare}
      title="Atividade compartilhada"
      description="Este endereço vai abrir a atividade compartilhada com você. A página está em construção (F3)."
    />
  );
}
