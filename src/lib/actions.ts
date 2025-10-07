// @ts-nocheck
'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { adjustStock } from '@/ai/flows/automatic-stock-adjustment';
import { products } from './data';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function login(prevState: any, formData: FormData) {
  const validatedFields = loginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // In a real app, you'd validate credentials with Firebase Auth
  redirect('/');
}


export async function logout() {
  // In a real app, you'd sign the user out with Firebase Auth
  redirect('/login');
}

export async function sellProduct(prevState: any, formData: FormData) {
  const schema = z.object({
    productId: z.string(),
    quantitySold: z.coerce.number().int().positive(),
  });

  const validatedFields = schema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid data',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const { productId, quantitySold } = validatedFields.data;
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return { message: 'Product not found.', errors: null };
  }

  try {
    const adjustment = await adjustStock({
      productId,
      quantitySold,
      currentStockLevel: product.quantity,
    });
    
    console.log('AI Stock Adjustment:', adjustment);

    // In a real app, you would update the stock in Firestore with `adjustment.adjustedStockLevel`.
    // For this demo, we'll just return a success message with the AI's reasoning.
    
    return { 
      message: `Sale recorded. ${adjustment.reasoning}`,
      reasoning: adjustment.reasoning,
      adjustedStockLevel: adjustment.adjustedStockLevel,
      errors: null 
    };
  } catch (error) {
    console.error(error);
    return { message: 'Failed to adjust stock using AI.', errors: null };
  }
}

export async function addProduct(prevState: any, formData: FormData) {
  const schema = z.object({
    name: z.string().min(1),
    price: z.coerce.number(),
    quantity: z.coerce.number().int(),
    category: z.string().min(1),
    imageUrl: z.string().url(),
  });
  
  const validatedFields = schema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid data',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // In a real app, you would add the product to Firestore.
  console.log('New Product Data:', validatedFields.data);

  return { message: 'Product added successfully.', errors: null };
}
