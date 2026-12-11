import { CalendarPlus, ListPlus, Share2 } from "lucide-react";

import { ClientSlugInitial, ClientSlugTitle } from "@/components/shell/client-tabs";
import { ClientTabsForRole } from "@/components/shell/client-tabs-for-role";
import { Button } from "@/components/ui/button";

/**
 * Cliente 360° (PRD 7.2): header fixo + abas. F0: estrutura. Na F2 o header
 * lê o cliente (logo, status, fee, tempo de casa, saúde) e UUID → 308 para o slug.
 */
export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="mb-6 rounded-xl border bg-card p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-md bg-grad-violet font-display-caps text-[1.25rem] text-white">
              <ClientSlugInitial />
            </span>
            <div className="min-w-0">
              <p className="eyebrow">Cliente</p>
              <h1 className="mt-1.5 truncate font-display-caps text-h2 text-ink-900">
                <ClientSlugTitle />
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" disabled>
              <CalendarPlus aria-hidden strokeWidth={1.75} />
              Nova ata
            </Button>
            <Button size="sm" variant="outline" disabled>
              <ListPlus aria-hidden strokeWidth={1.75} />
              Nova atividade
            </Button>
            <Button size="sm" variant="outline" disabled>
              <Share2 aria-hidden strokeWidth={1.75} />
              Compartilhar acesso
            </Button>
          </div>
        </div>
      </header>
      <ClientTabsForRole />
      <div className="pt-6">{children}</div>
    </>
  );
}
