import { Wallet } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Financeiro" };

export default function FinanceiroPage() {
  return (
    <ComingSoon
      eyebrow="Asaas"
      title="Financeiro"
      description="MRR, recebido, a receber, vencido e cobranças."
      phase="F5 (leitura na F4)"
      icon={Wallet}
    />
  );
}
