import { Bell } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Notificações" };

export default function NotificacoesPage() {
  return (
    <ComingSoon
      eyebrow="Central"
      title="Notificações"
      description="Avisos do HuB e preferências por tipo."
      phase="F5"
      icon={Bell}
    />
  );
}
