"use client";

import { TriangleAlert } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

/** Estado de erro padrão dentro do shell (usado pelos error.tsx). */
export function ErrorState({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Só o digest: a mensagem do servidor pode conter dados internos.
    if (error.digest) console.warn("Erro de renderização", error.digest);
  }, [error]);

  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-md border border-danger/25 bg-card px-6 py-14 text-center"
    >
      <span className="mb-4 flex size-12 items-center justify-center rounded-pill bg-danger/10 text-danger">
        <TriangleAlert aria-hidden className="size-6" strokeWidth={1.75} />
      </span>
      <h2 className="text-h3 font-semibold text-ink-900">Não foi possível carregar esta tela</h2>
      <p className="mt-2 max-w-md text-ink-500">Tente de novo. Se continuar, avise o time da Vivaz.</p>
      <Button className="mt-6" onClick={reset}>
        Tentar de novo
      </Button>
    </div>
  );
}
