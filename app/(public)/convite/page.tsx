import { MailCheck } from "lucide-react";
import type { Metadata } from "next";

import { PublicMessage } from "@/components/vivaz/public-message";

export const metadata: Metadata = { title: "Aceitar convite" };

export default function InvitePage() {
  return (
    <PublicMessage
      icon={MailCheck}
      title="Aceitar convite"
      description="Aqui você vai definir sua senha a partir do convite por e-mail. Disponível na F2."
    />
  );
}
