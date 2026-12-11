import { UserCog } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Usuários" };

export default function UsuariosPage() {
  return (
    <ComingSoon
      eyebrow="Administração"
      title="Usuários"
      description="Convites, papéis, vínculos com clientes e acessos."
      phase="F2"
      icon={UserCog}
    />
  );
}
