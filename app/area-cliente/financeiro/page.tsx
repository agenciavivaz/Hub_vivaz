import { Wallet } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Financeiro" };

export default function ClientFinanceiroPage() {
  return (
    <ComingSoon
      eyebrow="Sua conta"
      title="Financeiro"
      description="Cobranças e notas fiscais."
      phase="F4"
      icon={Wallet}
    />
  );
}
