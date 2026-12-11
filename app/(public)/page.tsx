import { ArrowRight, BarChart3, CalendarDays, CheckSquare } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { VivazLogo } from "@/components/vivaz/vivaz-logo";

const FEATURES = [
  { icon: CalendarDays, title: "Reuniões", text: "Atas e planos de ação sempre à mão." },
  { icon: CheckSquare, title: "Atividades", text: "O que está em andamento, o que precisa de você." },
  { icon: BarChart3, title: "Performance", text: "Mídia e funil de vendas no mesmo lugar." },
];

/** Landing. Quem já está logado é redirecionado pelo proxy para a sua área. */
export default function LandingPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 py-16">
      <VivazLogo size={56} showWordmark={false} />
      <p className="mt-8 eyebrow">Vivaz Agência</p>
      <h1 className="mt-3 text-center font-display-caps text-[2rem] leading-tight text-ink-900 sm:text-[2.5rem]">
        HuB Vivaz
      </h1>
      <p className="mt-4 max-w-md text-center text-[1rem] text-ink-500">
        Seu espaço de parceria com a Vivaz: reuniões, atividades e resultados, tudo conectado.
      </p>
      <Button asChild size="lg" className="mt-8 shadow-violet">
        <Link href="/auth">
          Entrar
          <ArrowRight aria-hidden strokeWidth={1.75} />
        </Link>
      </Button>
      <ul className="mt-14 grid w-full max-w-3xl gap-4 sm:grid-cols-3">
        {FEATURES.map((feature) => (
          <li key={feature.title} className="rounded-md border bg-card p-5 text-center shadow-sm">
            <span className="mx-auto flex size-11 items-center justify-center rounded-pill bg-violet-50 text-violet-700">
              <feature.icon aria-hidden className="size-5" strokeWidth={1.75} />
            </span>
            <h2 className="mt-3 font-semibold text-ink-900">{feature.title}</h2>
            <p className="mt-1 text-caption text-ink-500">{feature.text}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
