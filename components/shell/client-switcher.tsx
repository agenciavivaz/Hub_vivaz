"use client";

import { Building2, ChevronsUpDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

/**
 * Seletor de cliente fixo no topo da sidebar (PRD 8.3): abre a Cliente 360°.
 * F0: sem dados. A lista real chega na F2, com os clientes do banco.
 */
export function ClientSwitcher() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="border bg-ink-50 data-[state=open]:bg-hover"
              tooltip="Selecionar cliente"
            >
              <span className="flex size-8 items-center justify-center rounded-sm bg-violet-50 text-violet-700">
                <Building2 aria-hidden className="size-4" strokeWidth={1.75} />
              </span>
              <span className="grid flex-1 text-left leading-tight">
                <span className="text-caption text-ink-500">Cliente</span>
                <span className="truncate font-medium text-ink-900">Selecionar cliente</span>
              </span>
              <ChevronsUpDown aria-hidden className="ml-auto size-4 text-ink-500" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64" align="start">
            <DropdownMenuLabel>Clientes</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled>A lista de clientes chega na F2</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
