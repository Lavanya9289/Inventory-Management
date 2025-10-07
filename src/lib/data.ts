import type { Product, SalesData } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const products: Product[] = [
  {
    id: 'prod_001',
    name: 'Ergonomic Office Chair',
    price: 249.99,
    quantity: 25,
    category: 'Furniture',
    imageUrl: PlaceHolderImages[0].imageUrl,
    status: 'In Stock',
  },
  {
    id: 'prod_002',
    name: 'Wireless Mechanical Keyboard',
    price: 129.99,
    quantity: 8,
    category: 'Electronics',
    imageUrl: PlaceHolderImages[1].imageUrl,
    status: 'Low Stock',
  },
  {
    id: 'prod_003',
    name: '4K IPS Monitor',
    price: 499.99,
    quantity: 15,
    category: 'Electronics',
    imageUrl: PlaceHolderImages[2].imageUrl,
    status: 'In Stock',
  },
  {
    id: 'prod_004',
    name: 'Designer Desk Lamp',
    price: 79.5,
    quantity: 30,
    category: 'Home Goods',
    imageUrl: PlaceHolderImages[3].imageUrl,
    status: 'In Stock',
  },
  {
    id: 'prod_005',
    name: 'Leather-bound Journal',
    price: 24.0,
    quantity: 0,
    category: 'Stationery',
    imageUrl: PlaceHolderImages[4].imageUrl,
    status: 'Out of Stock',
  },
  {
    id: 'prod_006',
    name: 'Smart Water Bottle',
    price: 55.0,
    quantity: 4,
    category: 'Gadgets',
    imageUrl: PlaceHolderImages[5].imageUrl,
    status: 'Low Stock',
  },
  {
    id: 'prod_007',
    name: 'Noise-Cancelling Headphones',
    price: 349.0,
    quantity: 12,
    category: 'Electronics',
    imageUrl: PlaceHolderImages[6].imageUrl,
    status: 'In Stock',
  },
];

export const salesData: SalesData[] = [
  { month: 'Jan', sales: 4500 },
  { month: 'Feb', sales: 4200 },
  { month: 'Mar', sales: 5800 },
  { month: 'Apr', sales: 5300 },
  { month: 'May', sales: 6200 },
  { month: 'Jun', sales: 7100 },
];
