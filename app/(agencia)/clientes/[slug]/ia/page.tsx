import { Bot } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";

export const metadata: Metadata = { title: "IA" };

export default function ClientAiPage() {
  return (
    <EmptyState
      icon={Bot}
      title="IA: em construção"
      description="Assistente com o contexto do cliente. Chega na F6."
    />
  );
}
