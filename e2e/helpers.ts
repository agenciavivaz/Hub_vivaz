import { expect, type Page } from "@playwright/test";

/** Falha o teste se a página logar erro no console ou lançar exceção (DoD: sem erro no console). */
export function trackConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));
  return errors;
}

export async function loginAs(page: Page, roleLabel: "Administrador" | "Colaborador" | "Cliente") {
  await page.goto("/auth");
  await page.getByRole("button", { name: new RegExp(roleLabel) }).click();
  // Espera o redirect do login: o cookie só existe depois dele.
  await page.waitForURL((url) => !url.pathname.startsWith("/auth"));
}

export async function expectPageReady(page: Page) {
  await expect(page.locator("h1").first()).toBeVisible();
}
