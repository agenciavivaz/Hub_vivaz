import { Bot } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Vivaz AI" };

export default function ClientVivazAiPage() {
  return (
    <ComingSoon
      eyebrow="Em breve"
      title="Vivaz AI"
      description="Assistente com o contexto da sua conta."
      phase="F6"
      icon={Bot}
    />
  );
}
