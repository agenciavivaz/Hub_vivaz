import { AgencySidebar } from "@/components/shell/agency-sidebar";
import { AgencyTopbar } from "@/components/shell/agency-topbar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

/** Shell da agência (admin e colaborador). O acesso por papel é decidido no proxy.ts. */
export default function AgencyLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AgencySidebar />
      <SidebarInset className="bg-background">
        <AgencyTopbar />
        <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
