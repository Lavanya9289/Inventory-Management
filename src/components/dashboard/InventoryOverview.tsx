import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/lib/types';

interface InventoryOverviewProps {
  products: Product[];
}

export function InventoryOverview({ products }: InventoryOverviewProps) {
  const criticalStock = products
    .filter(p => p.status !== 'In Stock')
    .sort((a, b) => a.quantity - b.quantity)
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Inventory Overview</CardTitle>
        <CardDescription>Items that need your attention.</CardDescription>
      </CardHeader>
      <CardContent>
        {criticalStock.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead className="text-right">Qty</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {criticalStock.map(product => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        width={40}
                        height={40}
                        className="rounded-md object-cover"
                        data-ai-hint="product image"
                      />
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <Badge
                          variant={product.status === 'Out of Stock' ? 'destructive' : 'secondary'}
                          className={product.status === 'Low Stock' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300' : ''}
                        >
                          {product.status}
                        </Badge>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">{product.quantity}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-8">
            <p className="text-lg font-medium">All Green!</p>
            <p className="text-sm text-muted-foreground">Your inventory is well-stocked.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
