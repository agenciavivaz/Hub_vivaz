import { expect, test } from "@playwright/test";

import { expectPageReady, loginAs, trackConsoleErrors } from "./helpers";

const AGENCY_ROUTES = [
  "/dashboard",
  "/clientes",
  "/clientes/setima",
  "/clientes/setima/atividades",
  "/clientes/setima/reunioes",
  "/clientes/setima/reunioes/ata-de-teste",
  "/clientes/setima/performance",
  "/clientes/setima/acessos",
  "/clientes/setima/integracoes",
  "/atividades",
  "/reunioes",
  "/financeiro",
  "/educacao",
  "/ferramentas",
  "/ferramentas/projecao",
  "/ferramentas/matriz-inside-sales",
  "/ferramentas/matriz-ecommerce",
  "/ferramentas/matriz-performance-pro",
  "/ferramentas/precificacao-mercado-livre",
  "/ferramentas/precificacao-produto",
  "/ferramentas/dre-projetado",
  "/notificacoes",
  "/usuarios",
  "/configuracoes",
];

const CLIENT_ROUTES = [
  "/area-cliente",
  "/area-cliente/reunioes",
  "/area-cliente/reunioes/ata-de-teste",
  "/area-cliente/atividades",
  "/area-cliente/performance",
  "/area-cliente/dashboards",
  "/area-cliente/financeiro",
  "/area-cliente/trilhas",
  "/area-cliente/vivaz-ai",
];

test.describe("público", () => {
  test("landing, login e links públicos abrem sem login", async ({ page }) => {
    const errors = trackConsoleErrors(page);
    for (const path of [
      "/",
      "/auth",
      "/convite",
      "/auth/redefinir-senha",
      "/reunioes/link-antigo",
      "/atividades/link-antigo",
    ]) {
      await page.goto(path);
      await expectPageReady(page);
    }
    expect(errors).toEqual([]);
  });

  test("anônimo é mandado para o login e volta ao destino", async ({ page }) => {
    await page.goto("/clientes/setima");
    await expect(page).toHaveURL(/\/auth\?next=%2Fclientes%2Fsetima/);
    await page.getByRole("button", { name: /Administrador/ }).click();
    await expect(page).toHaveURL(/\/clientes\/setima$/);
  });

  test("rota antiga /area-cliente/atas redireciona", async ({ page }) => {
    await loginAs(page, "Cliente");
    await page.goto("/area-cliente/atas");
    await expect(page).toHaveURL(/\/area-cliente\/reunioes$/);
  });
});

test.describe("agência", () => {
  test("admin navega por todas as rotas da agência", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "mobile", "agência é desktop-first");
    const errors = trackConsoleErrors(page);
    await loginAs(page, "Administrador");
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole("link", { name: "Usuários" })).toBeVisible();
    for (const path of AGENCY_ROUTES) {
      await page.goto(path);
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expectPageReady(page);
    }
    expect(errors).toEqual([]);
  });

  test("colaborador não vê nem abre Usuários", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "mobile", "agência é desktop-first");
    await loginAs(page, "Colaborador");
    await expect(page.getByRole("link", { name: "Clientes" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Usuários" })).toHaveCount(0);
    await page.goto("/usuarios");
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test("colaborador não vê nem abre Acessos e Integrações do cliente", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "mobile", "agência é desktop-first");
    await loginAs(page, "Colaborador");
    await page.goto("/clientes/setima");
    const tabs = page.getByRole("navigation", { name: "Seções do cliente" });
    await expect(tabs.getByRole("link", { name: "Reuniões" })).toBeVisible();
    await expect(tabs.getByRole("link", { name: "Acessos" })).toHaveCount(0);
    await expect(tabs.getByRole("link", { name: "Integrações" })).toHaveCount(0);
    await page.goto("/clientes/setima/integracoes");
    await expect(page).toHaveURL(/\/dashboard$/);
  });
});

test.describe("área do cliente", () => {
  test("cliente navega pela área do cliente e não entra na agência", async ({ page }) => {
    const errors = trackConsoleErrors(page);
    await loginAs(page, "Cliente");
    await expect(page).toHaveURL(/\/area-cliente$/);
    for (const path of CLIENT_ROUTES) {
      await page.goto(path);
      await expectPageReady(page);
    }
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/area-cliente$/);
    expect(errors).toEqual([]);
  });

  test("no celular, a bottom nav leva às seções", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "só no celular");
    await loginAs(page, "Cliente");
    const bottomNav = page.locator("nav.fixed");
    await bottomNav.getByRole("link", { name: "Atividades" }).click();
    await expect(page).toHaveURL(/\/area-cliente\/atividades$/);
    await bottomNav.getByRole("button", { name: "Mais" }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Financeiro" }).click();
    await expect(page).toHaveURL(/\/area-cliente\/financeiro$/);
  });

  test("sair encerra a sessão", async ({ page }) => {
    await loginAs(page, "Cliente");
    await page.getByRole("button", { name: "Abrir menu da conta" }).click();
    await page.getByRole("button", { name: "Sair" }).click();
    await expect(page).toHaveURL(/\/auth$/);
    await page.goto("/area-cliente");
    await expect(page).toHaveURL(/\/auth\?next=/);
  });
});
