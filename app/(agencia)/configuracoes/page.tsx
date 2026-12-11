import { Settings } from "lucide-react";
import type { Metadata } from "next";

import { ComingSoon } from "@/components/vivaz/coming-soon";

export const metadata: Metadata = { title: "Configurações" };

export default function ConfiguracoesPage() {
  return (
    <ComingSoon
      eyebrow="Administração"
      title="Configurações"
      description="Integrações globais, templates de ata e categorias."
      phase="F6"
      icon={Settings}
    />
  );
}
