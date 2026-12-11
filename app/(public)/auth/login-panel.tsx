import { Building2, ShieldCheck, UserRound } from "lucide-react";

import { fakeLogin } from "@/lib/auth/actions";
import { ROLES, type Role } from "@/lib/auth/access";
import { FAKE_USERS, ROLE_LABELS, isFakeAuthEnabled } from "@/lib/auth/fake-session";

const ROLE_ICONS: Record<Role, typeof ShieldCheck> = {
  admin: ShieldCheck,
  collaborator: UserRound,
  client: Building2,
};

const ERRORS: Record<string, string> = {
  papel: "Escolha um dos perfis para entrar.",
  indisponivel: "O login ainda não está disponível neste ambiente.",
};

/** Lê searchParams (dado de request): renderizado dentro de <Suspense>. */
export async function LoginPanel({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : "";
  const error = typeof params.erro === "string" ? ERRORS[params.erro] : undefined;

  if (!isFakeAuthEnabled()) {
    return (
      <div className="space-y-2">
        <h1 className="text-h2 font-semibold text-ink-900">Entrar</h1>
        <p className="text-ink-500">
          O login com e-mail e senha chega na próxima fase. Por enquanto, este ambiente não tem acesso.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-h2 font-semibold text-ink-900">Entrar</h1>
        <p className="text-ink-500">
          Ambiente de pré-visualização: escolha um perfil de teste. O login com e-mail e senha chega na
          próxima fase.
        </p>
      </div>
      {error && (
        <p role="alert" className="rounded-sm border border-danger/30 bg-danger/8 px-3 py-2 text-ink-900">
          {error}
        </p>
      )}
      <form action={fakeLogin} className="space-y-3">
        <input type="hidden" name="next" value={next} />
        {ROLES.map((role) => {
          const Icon = ROLE_ICONS[role];
          return (
            <button
              key={role}
              type="submit"
              name="role"
              value={role}
              className="flex w-full items-center gap-4 rounded-md border bg-card p-4 text-left shadow-sm transition-[box-shadow,border-color] duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:border-violet-500 hover:shadow-md focus-visible:border-violet-500"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-pill bg-violet-50 text-violet-700">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-ink-900">{ROLE_LABELS[role]}</span>
                <span className="block truncate text-caption text-ink-500">{FAKE_USERS[role].name}</span>
              </span>
            </button>
          );
        })}
      </form>
    </div>
  );
}
