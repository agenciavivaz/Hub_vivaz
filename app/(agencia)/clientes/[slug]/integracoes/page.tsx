import { Plug } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";

export const metadata: Metadata = { title: "Integrações" };

export default function ClientIntegrationsPage() {
  return (
    <EmptyState
      icon={Plug}
      title="Integrações: em construção"
      description="Meta, CRM, Reportei e webhook do Make. Chega na F2."
    />
  );
}
