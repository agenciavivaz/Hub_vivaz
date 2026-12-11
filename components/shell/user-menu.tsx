import { LogOut } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { logout } from "@/lib/auth/actions";
import { ROLE_LABELS } from "@/lib/auth/fake-session";
import { getSessionUser } from "@/lib/auth/session";

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/** Lê a sessão: sempre dentro de <Suspense>. */
export async function UserMenu() {
  const user = await getSessionUser();
  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-pill" aria-label="Abrir menu da conta">
          <Avatar className="size-8">
            <AvatarFallback className="bg-violet-50 text-caption font-semibold text-violet-700">
              {initials(user.name)}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="space-y-0.5">
          <span className="block truncate font-semibold text-ink-900">{user.name}</span>
          <span className="block truncate text-caption font-normal text-ink-500">{user.email}</span>
          <span className="block text-caption font-normal text-violet-700">{ROLE_LABELS[user.role]}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <form action={logout}>
          <button
            type="submit"
            className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-body text-ink-900 outline-hidden hover:bg-hover focus-visible:bg-hover"
          >
            <LogOut aria-hidden className="size-4 text-ink-500" strokeWidth={1.75} />
            Sair
          </button>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function UserMenuSkeleton() {
  return <span aria-hidden className="size-8 animate-pulse rounded-pill bg-ink-100" />;
}
