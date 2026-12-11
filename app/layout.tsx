import type { Metadata, Viewport } from "next";
import { Montserrat, Orbitron } from "next/font/google";

import { TooltipProvider } from "@/components/ui/tooltip";
import { appUrl } from "@/lib/env";

import "./globals.css";

/* Montserrat: toda a UI. Orbitron: display até a Good Times licenciada entrar em /public/fonts (PRD 8.2). */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(appUrl()),
  title: {
    default: "HuB Vivaz",
    template: "%s · HuB Vivaz",
  },
  description: "Reuniões, atividades e resultados da sua parceria com a Vivaz Agência.",
  applicationName: "HuB Vivaz",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#A419BC",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${orbitron.variable} h-full`}>
      <body className="min-h-full">
        <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
      </body>
    </html>
  );
}
