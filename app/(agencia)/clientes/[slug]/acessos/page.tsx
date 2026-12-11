import { KeyRound } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/vivaz/empty-state";

export const metadata: Metadata = { title: "Acessos" };

export default function ClientAccessPage() {
  return (
    <EmptyState
      icon={KeyRound}
      title="Acessos: em construção"
      description="Usuários do cliente: convidar, reenviar, resetar senha e remover. Chega na F2."
    />
  );
}
