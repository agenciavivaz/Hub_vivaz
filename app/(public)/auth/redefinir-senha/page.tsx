import { KeyRound } from "lucide-react";
import type { Metadata } from "next";

import { PublicMessage } from "@/components/vivaz/public-message";

export const metadata: Metadata = { title: "Redefinir senha" };

export default function ResetPasswordPage() {
  return (
    <PublicMessage
      icon={KeyRound}
      title="Redefinir senha"
      description="A troca de senha por e-mail chega na F2, junto com o login do Supabase."
    />
  );
}
