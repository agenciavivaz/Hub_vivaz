import { NextResponse, type NextRequest } from "next/server";

import { decideAccess } from "@/lib/auth/access";
import { FAKE_ROLE_COOKIE, isFakeAuthEnabled, parseFakeRole } from "@/lib/auth/fake-session";

/**
 * Proxy (ex-middleware): decide a navegação por papel antes de renderizar.
 * F0: papel vem do cookie do login fake. F1: vem do JWT do Supabase
 * (`user_role` injetado pelo Custom Access Token Hook).
 */
export function proxy(request: NextRequest) {
  const role = isFakeAuthEnabled() ? parseFakeRole(request.cookies.get(FAKE_ROLE_COOKIE)?.value) : null;

  const decision = decideAccess(request.nextUrl.pathname, role);
  if (decision.type === "redirect") {
    return NextResponse.redirect(new URL(decision.to, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Tudo, menos API, assets do Next e arquivos estáticos.
    "/((?!api|_next/static|_next/image|favicon.ico|brand/|fonts/|.*\\.(?:png|jpg|jpeg|svg|webp|ico|woff2?)$).*)",
  ],
};
