"use client";

import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/** Busca global ⌘K (PRD 7.13, P1). Por enquanto só o lugar dela no shell. */
export function SearchButton() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          aria-disabled="true"
          className="w-9 justify-center gap-2 rounded-pill bg-card px-0 text-ink-500 md:w-56 md:justify-start md:px-3"
          onClick={(event) => event.preventDefault()}
        >
          <Search aria-hidden className="size-4" strokeWidth={1.75} />
          <span className="hidden md:inline">Buscar</span>
          <kbd className="ml-auto hidden rounded-xs border bg-ink-50 px-1.5 text-[0.7rem] text-ink-500 md:inline">
            ⌘K
          </kbd>
          <span className="sr-only md:hidden">Buscar (em breve)</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>Busca global: em breve</TooltipContent>
    </Tooltip>
  );
}
