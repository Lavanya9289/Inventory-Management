import { StatCards } from '@/components/dashboard/StatCards';
import { SalesChart } from '@/components/dashboard/SalesChart';
import { InventoryOverview } from '@/components/dashboard/InventoryOverview';
import { products, salesData } from '@/lib/data';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">A quick overview of your inventory and sales.</p>
      </div>
      <StatCards products={products} />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesChart data={salesData} />
        </div>
        <div className="lg:col-span-1">
          <InventoryOverview products={products} />
        </div>
      </div>
    </div>
  );
}
