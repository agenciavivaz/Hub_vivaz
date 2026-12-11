import {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Building2,
  CalendarDays,
  CheckSquare,
  Home,
  LayoutDashboard,
  type LucideIcon,
  Settings,
  UserCog,
  Wallet,
  Wrench,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Item visível, mas ainda sem tela (mostra "em breve"). */
  disabled?: boolean;
};

/** Sidebar da agência (PRD 8.3). Usuários e Configurações são só do admin. */
export const AGENCY_NAV: NavItem[] = [
  { label: "Início", href: "/dashboard", icon: Home },
  { label: "Clientes", href: "/clientes", icon: Building2 },
  { label: "Atividades", href: "/atividades", icon: CheckSquare },
  { label: "Reuniões", href: "/reunioes", icon: CalendarDays },
  { label: "Financeiro", href: "/financeiro", icon: Wallet },
  { label: "Trilhas", href: "/educacao", icon: BookOpen },
  { label: "Ferramentas", href: "/ferramentas", icon: Wrench },
];

export const ADMIN_NAV: NavItem[] = [
  { label: "Usuários", href: "/usuarios", icon: UserCog },
  { label: "Configurações", href: "/configuracoes", icon: Settings },
];

/** Área do cliente (PRD 7.5). */
export const CLIENT_NAV: NavItem[] = [
  { label: "Início", href: "/area-cliente", icon: Home },
  { label: "Reuniões", href: "/area-cliente/reunioes", icon: CalendarDays },
  { label: "Atividades", href: "/area-cliente/atividades", icon: CheckSquare },
  { label: "Performance", href: "/area-cliente/performance", icon: BarChart3 },
  { label: "Dashboards", href: "/area-cliente/dashboards", icon: LayoutDashboard },
  { label: "Financeiro", href: "/area-cliente/financeiro", icon: Wallet },
  { label: "Trilhas", href: "/area-cliente/trilhas", icon: BookOpen },
  { label: "Vivaz AI", href: "/area-cliente/vivaz-ai", icon: Bot, disabled: true },
];

/** Os 4 primeiros vão para a bottom nav no celular; o resto fica em "Mais". */
export const CLIENT_BOTTOM_NAV_COUNT = 4;

export const NOTIFICATIONS_HREF = "/notificacoes";
export const NotificationsIcon = Bell;

/** Abas da Cliente 360° com URL própria (PRD 7.2). */
export const CLIENT_TABS = [
  { label: "Visão geral", segment: "" },
  { label: "Atividades", segment: "atividades" },
  { label: "Reuniões", segment: "reunioes" },
  { label: "Performance", segment: "performance" },
  { label: "Dashboards", segment: "dashboards" },
  { label: "Financeiro", segment: "financeiro" },
  { label: "Acessos", segment: "acessos", adminOnly: true },
  { label: "Integrações", segment: "integracoes", adminOnly: true },
  { label: "Trilhas", segment: "trilhas" },
  { label: "IA", segment: "ia" },
] as const;

/** Rótulos do breadcrumb por segmento de URL. */
export const SEGMENT_LABELS: Record<string, string> = {
  dashboard: "Início",
  clientes: "Clientes",
  atividades: "Atividades",
  reunioes: "Reuniões",
  financeiro: "Financeiro",
  educacao: "Trilhas",
  ferramentas: "Ferramentas",
  usuarios: "Usuários",
  configuracoes: "Configurações",
  notificacoes: "Notificações",
  performance: "Performance",
  dashboards: "Dashboards",
  acessos: "Acessos",
  integracoes: "Integrações",
  trilhas: "Trilhas",
  ia: "IA",
  projecao: "Projeção de faturamento",
  "matriz-inside-sales": "Matriz Inside Sales",
  "matriz-ecommerce": "Matriz E-commerce",
  "matriz-performance-pro": "Matriz Performance Pro",
  "precificacao-mercado-livre": "Precificação Mercado Livre",
  "precificacao-produto": "Precificação de Produto",
  "dre-projetado": "DRE Projetado",
};

export function isActivePath(pathname: string, href: string, exact = false): boolean {
  if (exact || href === "/area-cliente") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
