import { AppSidebar } from '@/components/layout/AppSidebar';
import { Header } from '@/components/layout/Header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  // In a real app, this layout would be protected, redirecting to /login if not authenticated.
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="flex flex-col @container/main">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 @lg/main:p-6 @2xl/main:p-8">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
