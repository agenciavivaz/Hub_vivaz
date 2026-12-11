import Image from "next/image";

import { cn } from "@/lib/utils";

/** Símbolo Vivaz + wordmark "HUB" (display). */
export function VivazLogo({
  className,
  showWordmark = true,
  size = 28,
}: {
  className?: string;
  showWordmark?: boolean;
  size?: number;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/brand/vivaz-symbol.png"
        alt="Vivaz"
        width={Math.round(size * (517 / 659))}
        height={size}
        priority
      />
      {showWordmark && (
        <span className="font-display-caps text-[1.05rem] leading-none text-ink-900">HUB</span>
      )}
    </span>
  );
}
