import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Archive, AlertTriangle, DollarSign } from 'lucide-react';
import type { Product } from '@/lib/types';

interface StatCardsProps {
  products: Product[];
}

export function StatCards({ products }: StatCardsProps) {
  const totalValue = products.reduce((acc, p) => acc + p.price * p.quantity, 0);
  const totalItems = products.reduce((acc, p) => acc + p.quantity, 0);
  const lowStockItems = products.filter(p => p.quantity > 0 && p.quantity < 10).length;
  
  const stats = [
    { title: 'Total Inventory Value', value: `$${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, icon: DollarSign },
    { title: 'Total Items', value: totalItems.toLocaleString(), icon: Package },
    { title: 'Product Variants', value: products.length, icon: Archive },
    { title: 'Low Stock Items', value: lowStockItems, icon: AlertTriangle, className: lowStockItems > 0 ? 'text-destructive' : '' },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${stat.className || ''}`}>
              {stat.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
