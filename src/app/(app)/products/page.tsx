'use client';

import * as React from 'react';
import { PlusCircle } from 'lucide-react';
import { ProductTable } from '@/components/products/ProductTable';
import { ProductDialogs, type DialogState } from '@/components/products/ProductDialogs';
import { Button } from '@/components/ui/button';
import { products as initialProducts } from '@/lib/data';
import type { Product } from '@/lib/types';

export default function ProductsPage() {
  const [products, setProducts] = React.useState<Product[]>(initialProducts);
  const [dialog, setDialog] = React.useState<DialogState>({ open: false });

  const handleOpenDialog = (type: DialogState['type'], product?: Product) => {
    setDialog({ open: true, type, product });
  };

  const handleCloseDialog = () => {
    setDialog({ open: false });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">Products</h1>
          <p className="text-muted-foreground">Manage your product inventory.</p>
        </div>
        <Button onClick={() => handleOpenDialog('add')}>
          <PlusCircle />
          Add Product
        </Button>
      </div>
      
      <ProductTable products={products} onAction={handleOpenDialog} />
      
      <ProductDialogs
        dialogState={dialog}
        onClose={handleCloseDialog}
      />
    </div>
  );
}
