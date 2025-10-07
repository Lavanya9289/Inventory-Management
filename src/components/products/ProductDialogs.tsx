'use client';

import * as React from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { useToast } from "@/hooks/use-toast"
import { addProduct, sellProduct } from '@/lib/actions';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export type DialogState = {
  open: boolean;
  type?: 'add' | 'edit' | 'sell';
  product?: Product;
};

interface ProductDialogsProps {
  dialogState: DialogState;
  onClose: () => void;
}

function SubmitButton({ children }: { children: React.ReactNode }) {
    const { pending } = useFormStatus();
    return <Button type="submit" disabled={pending}>{pending ? 'Submitting...' : children}</Button>;
}

function AddEditForm({ product, onClose }: { product?: Product, onClose: () => void }) {
  const initialState = { message: null, errors: {} };
  // We're using the same action for add and edit for simplicity. A real app would have separate actions.
  const [state, dispatch] = useFormState(addProduct, initialState);
  const { toast } = useToast();

  React.useEffect(() => {
    if (state.message && !state.errors) {
      toast({ title: "Success", description: state.message });
      onClose();
    } else if (state.message && state.errors) {
      toast({ variant: "destructive", title: "Error", description: state.message });
    }
  }, [state, toast, onClose]);
  
  return (
    <form action={dispatch} className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="name" className="text-right">Name</Label>
        <Input id="name" name="name" defaultValue={product?.name} className="col-span-3" required />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="category" className="text-right">Category</Label>
        <Input id="category" name="category" defaultValue={product?.category} className="col-span-3" required />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="price" className="text-right">Price</Label>
        <Input id="price" name="price" type="number" step="0.01" defaultValue={product?.price} className="col-span-3" required />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="quantity" className="text-right">Quantity</Label>
        <Input id="quantity" name="quantity" type="number" defaultValue={product?.quantity} className="col-span-3" required />
      </div>
       <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="imageUrl" className="text-right">Image URL</Label>
        <Input id="imageUrl" name="imageUrl" defaultValue={product?.imageUrl || PlaceHolderImages[0].imageUrl} className="col-span-3" required />
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <SubmitButton>{product ? 'Save Changes' : 'Add Product'}</SubmitButton>
      </DialogFooter>
    </form>
  );
}

function SellForm({ product, onClose }: { product: Product, onClose: () => void }) {
  const initialState = { message: null, errors: null, reasoning: null, adjustedStockLevel: null };
  const [state, dispatch] = useFormState(sellProduct, initialState);
  const { toast } = useToast();
  
  React.useEffect(() => {
    if (state.message && !state.errors) {
      toast({ 
        title: "Sale Recorded!",
        description: `New stock: ${state.adjustedStockLevel}. AI says: "${state.reasoning}"`,
      });
      onClose();
    } else if (state.message && state.errors) {
      toast({ variant: "destructive", title: "Error", description: state.message });
    }
  }, [state, toast, onClose]);

  return (
    <form action={dispatch} className="grid gap-4 py-4">
      <input type="hidden" name="productId" value={product.id} />
      <p>Current stock for <strong>{product.name}</strong>: {product.quantity}</p>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="quantitySold" className="text-right">Quantity Sold</Label>
        <Input id="quantitySold" name="quantitySold" type="number" defaultValue="1" className="col-span-3" required min="1" max={product.quantity}/>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <SubmitButton>Record Sale</SubmitButton>
      </DialogFooter>
    </form>
  );
}


export function ProductDialogs({ dialogState, onClose }: ProductDialogsProps) {
  const { open, type, product } = dialogState;

  const titles = {
    add: 'Add New Product',
    edit: 'Edit Product',
    sell: 'Record a Sale',
  };
  
  const descriptions = {
    add: "Fill in the details below to add a new product to your inventory.",
    edit: `Update the details for ${product?.name}.`,
    sell: `Record the number of units sold for ${product?.name}.`
  }
  
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">{titles[type as keyof typeof titles]}</DialogTitle>
          <DialogDescription>
            {descriptions[type as keyof typeof descriptions]}
          </DialogDescription>
        </DialogHeader>
        {type === 'add' && <AddEditForm onClose={onClose} />}
        {type === 'edit' && product && <AddEditForm product={product} onClose={onClose} />}
        {type === 'sell' && product && <SellForm product={product} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
}
