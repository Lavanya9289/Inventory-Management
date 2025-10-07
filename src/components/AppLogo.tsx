import { Package } from 'lucide-react';

export function AppLogo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Package className="h-7 w-7 text-primary" />
      <h1 className="text-xl font-bold font-headline text-foreground tracking-wide">
        StockPilot
      </h1>
    </div>
  );
}
