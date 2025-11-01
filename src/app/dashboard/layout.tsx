import AppHeader from "@/components/layout/AppHeader";
import AppSidebar from "@/components/layout/AppSidebar";
import MusicPlayer from "@/components/layout/MusicPlayer";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <AppSidebar />
        <main className="flex-1 flex flex-col pl-0 md:pl-[3rem] group-data-[collapsible=offcanvas]:pl-0 group-data-[state=expanded]:md:pl-[16rem] transition-[padding-left] duration-200 ease-linear">
          <AppHeader />
          <div className="flex-1 p-4 sm:p-6 pb-[110px]">
            {children}
          </div>
        </main>
      </div>
      <MusicPlayer />
    </SidebarProvider>
  );
}
