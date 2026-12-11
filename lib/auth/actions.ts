"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { ROLES, safeNextPath } from "./access";
import { FAKE_ROLE_COOKIE, isFakeAuthEnabled } from "./fake-session";

const fakeLoginSchema = z.object({
  role: z.enum(ROLES),
  next: z.string().optional(),
});

/** F0: entra com um papel de teste. Sai na F1. */
export async function fakeLogin(formData: FormData) {
  if (!isFakeAuthEnabled()) redirect("/auth?erro=indisponivel");

  const parsed = fakeLoginSchema.safeParse({
    role: formData.get("role"),
    next: formData.get("next") ?? undefined,
  });
  if (!parsed.success) redirect("/auth?erro=papel");

  (await cookies()).set(FAKE_ROLE_COOKIE, parsed.data.role, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  redirect(safeNextPath(parsed.data.next, parsed.data.role));
}

export async function logout() {
  (await cookies()).delete(FAKE_ROLE_COOKIE);
  redirect("/auth");
}
