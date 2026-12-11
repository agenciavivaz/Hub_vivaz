import { Wallet } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";

export const metadata: Metadata = { title: "Financeiro" };

export default function ClientFinancialPage() {
  return (
    <EmptyState
      icon={Wallet}
      title="Financeiro: em construção"
      description="Cobranças, assinaturas e notas fiscais. Chega na F4."
    />
  );
}
