import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Reuniões" };

export default function ClientReunioesPage() {
  return (
    <ComingSoon
      eyebrow="Sua parceria"
      title="Reuniões"
      description="As atas das suas reuniões com a Vivaz."
      phase="F4"
      icon={CalendarDays}
    />
  );
}
