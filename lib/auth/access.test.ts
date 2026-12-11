import { describe, expect, it } from "vitest";

import { areaForPath, decideAccess, homeForRole, isRole, safeNextPath } from "./access";

describe("areaForPath", () => {
  it.each([
    ["/", "public"],
    ["/auth", "public"],
    ["/convite", "public"],
    // Links públicos que já circulam no WhatsApp (PRD 10.1)
    ["/reunioes/reuniao-mensal-dez-2026", "public"],
    ["/reunioes/9b1c2d3e-0000-4000-8000-000000000000", "public"],
    ["/atividades/abc123", "public"],
    // Visões globais autenticadas, mesmo prefixo dos links públicos
    ["/reunioes", "agency"],
    ["/atividades", "agency"],
    ["/dashboard", "agency"],
    ["/clientes/setima/reunioes/ata-1", "agency"],
    ["/ferramentas/dre-projetado", "agency"],
    ["/usuarios", "admin"],
    ["/configuracoes", "admin"],
    ["/clientes/setima/acessos", "admin"],
    ["/clientes/setima/integracoes", "admin"],
    ["/clientes/setima/integracoes/meta", "admin"],
    ["/clientes/setima/financeiro", "agency"],
    ["/clientes/acessos", "agency"],
    ["/area-cliente", "client"],
    ["/area-cliente/reunioes/123", "client"],
  ] as const)("%s → %s", (path, area) => {
    expect(areaForPath(path)).toBe(area);
  });

  it("não confunde prefixos parecidos", () => {
    expect(areaForPath("/clientesx")).toBe("public");
    expect(areaForPath("/dashboards")).toBe("public");
  });
});

describe("decideAccess", () => {
  it("manda anônimo para o login guardando o destino", () => {
    expect(decideAccess("/clientes/setima", null)).toEqual({
      type: "redirect",
      to: "/auth?next=%2Fclientes%2Fsetima",
    });
  });

  it("deixa anônimo abrir link público de ata", () => {
    expect(decideAccess("/reunioes/qualquer-token", null)).toEqual({ type: "allow" });
  });

  it("anônimo não abre a agenda global de reuniões", () => {
    expect(decideAccess("/reunioes", null).type).toBe("redirect");
  });

  it("admin acessa a área de administração", () => {
    expect(decideAccess("/usuarios", "admin")).toEqual({ type: "allow" });
  });

  it("colaborador não acessa Usuários nem Configurações", () => {
    expect(decideAccess("/usuarios", "collaborator")).toEqual({ type: "redirect", to: "/dashboard" });
    expect(decideAccess("/configuracoes", "collaborator")).toEqual({ type: "redirect", to: "/dashboard" });
  });

  it("colaborador não abre Acessos nem Integrações do cliente, mas abre as outras abas", () => {
    expect(decideAccess("/clientes/setima/acessos", "collaborator")).toEqual({
      type: "redirect",
      to: "/dashboard",
    });
    expect(decideAccess("/clientes/setima/integracoes", "collaborator")).toEqual({
      type: "redirect",
      to: "/dashboard",
    });
    expect(decideAccess("/clientes/setima/reunioes", "collaborator")).toEqual({ type: "allow" });
    expect(decideAccess("/clientes/setima/acessos", "admin")).toEqual({ type: "allow" });
  });

  it("cliente não acessa a agência e volta para a área do cliente", () => {
    expect(decideAccess("/dashboard", "client")).toEqual({ type: "redirect", to: "/area-cliente" });
    expect(decideAccess("/clientes/setima", "client")).toEqual({ type: "redirect", to: "/area-cliente" });
  });

  it("agência não entra na área do cliente", () => {
    expect(decideAccess("/area-cliente", "admin")).toEqual({ type: "redirect", to: "/dashboard" });
  });

  it("usuário logado que abre / ou /auth vai para a sua área", () => {
    expect(decideAccess("/", "client")).toEqual({ type: "redirect", to: "/area-cliente" });
    expect(decideAccess("/auth", "collaborator")).toEqual({ type: "redirect", to: "/dashboard" });
  });

  it("usuário logado continua abrindo links públicos", () => {
    expect(decideAccess("/reunioes/abc", "client")).toEqual({ type: "allow" });
  });
});

describe("safeNextPath", () => {
  it("aceita destino interno permitido ao papel", () => {
    expect(safeNextPath("/clientes/setima", "admin")).toBe("/clientes/setima");
  });

  it.each(["https://evil.example", "//evil.example", "/\\evil.example", "", null, undefined])(
    "recusa destino externo ou vazio (%s)",
    (next) => {
      expect(safeNextPath(next, "admin")).toBe("/dashboard");
    },
  );

  it("recusa destino que o papel não pode abrir", () => {
    expect(safeNextPath("/usuarios", "client")).toBe("/area-cliente");
  });
});

describe("homeForRole / isRole", () => {
  it("leva cada papel para a sua área", () => {
    expect(homeForRole("admin")).toBe("/dashboard");
    expect(homeForRole("collaborator")).toBe("/dashboard");
    expect(homeForRole("client")).toBe("/area-cliente");
  });

  it("só reconhece os três papéis", () => {
    expect(isRole("admin")).toBe(true);
    expect(isRole("superuser")).toBe(false);
    expect(isRole(undefined)).toBe(false);
  });
});
