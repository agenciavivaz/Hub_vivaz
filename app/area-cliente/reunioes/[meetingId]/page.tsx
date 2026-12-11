import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Reunião" };

/** Ata vista pelo cliente (só com `visible_to_client`). Entra na F4. */
export default function ClientMeetingPage() {
  return (
    <ComingSoon
      eyebrow="Reuniões"
      title="Ata"
      phase="F4"
      icon={CalendarDays}
      back={{ label: "Voltar para Reuniões", href: "/area-cliente/reunioes" }}
    />
  );
}
