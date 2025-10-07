export type Product = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  imageUrl: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
};

export type SalesData = {
  month: string;
  sales: number;
};
