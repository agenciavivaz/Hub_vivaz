import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Reuniões" };

export default function ReunioesPage() {
  return (
    <ComingSoon
      eyebrow="Agenda"
      title="Reuniões"
      description="Calendário e lista de todas as reuniões, com filtro por cliente."
      phase="F3"
      icon={CalendarDays}
    />
  );
}
