import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";

import { PublicMessage } from "@/components/vivaz/public-message";

export const metadata: Metadata = { title: "Ata compartilhada" };

/**
 * Ata pública (/reunioes/[slug | share_token | uuid]). Na F3 vira SSR com
 * service role, liberada só com `public_share_enabled`. Até lá, não lê nada.
 */
export default function SharedMeetingPage() {
  return (
    <PublicMessage
      icon={CalendarDays}
      title="Ata compartilhada"
      description="Este endereço vai abrir a ata compartilhada com você. A página está em construção (F3)."
    />
  );
}
