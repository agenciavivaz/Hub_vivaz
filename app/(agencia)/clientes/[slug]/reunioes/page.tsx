import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";

export const metadata: Metadata = { title: "Reuniões" };

export default function ClientMeetingsPage() {
  return (
    <EmptyState
      icon={CalendarDays}
      title="Reuniões: em construção"
      description="Linha do tempo das atas, com status e compartilhamento. Chega na F3."
    />
  );
}
