'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './UserNav';

function getTitleFromPath(path: string): string {
    if (path === '/') return 'Dashboard';
    if (path.startsWith('/products')) return 'Products';
    return 'StockPilot';
}

export function Header() {
  const pathname = usePathname();
  const title = getTitleFromPath(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm @lg/main:px-6 @2xl/main:px-8">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <h1 className="hidden text-2xl font-bold font-headline md:block">{title}</h1>
      </div>
      <div className="hidden md:block">
        <UserNav />
      </div>
    </header>
  );
}
