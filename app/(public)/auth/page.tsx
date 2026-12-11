import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { VivazLogo } from "@/components/vivaz/vivaz-logo";

import { LoginPanel } from "./login-panel";

export const metadata: Metadata = { title: "Entrar" };

export default function AuthPage({ searchParams }: PageProps<"/auth">) {
  return (
    <main className="grid min-h-svh lg:grid-cols-[1fr_1.1fr]">
      {/* Gradiente permitido só aqui, no símbolo e no card de destaque (PRD 8.2). */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-grad-violet p-12 text-white lg:flex">
        {/* Véu escuro: garante contraste AA do texto branco sobre a parte clara do gradiente. */}
        <div aria-hidden className="absolute inset-0 bg-ink-900/30" />
        <p className="relative font-display-caps text-[1.1rem]">HUB Vivaz</p>
        <div className="relative space-y-4">
          <p className="font-display-caps text-[2rem] leading-tight">Marketing e growth em um só lugar</p>
          <p className="max-w-sm text-white/90">
            Reuniões, atividades, performance e financeiro da sua parceria com a Vivaz.
          </p>
        </div>
        <p className="relative text-caption text-white/85">Vivaz Agência</p>
      </aside>
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <VivazLogo className="mb-10" />
          <Suspense fallback={<Skeleton className="h-72" />}>
            <LoginPanel searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
