import { SearchX } from "lucide-react";

import { PublicMessage } from "@/components/vivaz/public-message";

export default function NotFound() {
  return (
    <PublicMessage
      icon={SearchX}
      title="Página não encontrada"
      description="O endereço pode estar incorreto ou o conteúdo não está mais disponível."
    />
  );
}
