"use client";

import { TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PublicMessage } from "@/components/vivaz/public-message";

export default function PublicError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <PublicMessage
      icon={TriangleAlert}
      title="Algo deu errado"
      description="Não conseguimos carregar esta página. Tente de novo em instantes."
    >
      <Button className="mt-6" onClick={reset}>
        Tentar de novo
      </Button>
    </PublicMessage>
  );
}
