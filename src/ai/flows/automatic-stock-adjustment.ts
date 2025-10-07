'use server';

/**
 * @fileOverview This file implements the Automatic Stock Adjustment flow.
 *
 * - adjustStock - A function that adjusts the stock level based on sales data.
 * - AdjustStockInput - The input type for the adjustStock function.
 * - AdjustStockOutput - The return type for the adjustStock function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustStockInputSchema = z.object({
  productId: z.string().describe('The ID of the product.'),
  quantitySold: z.number().describe('The quantity of the product sold.'),
  currentStockLevel: z.number().describe('The current stock level of the product.'),
});
export type AdjustStockInput = z.infer<typeof AdjustStockInputSchema>;

const AdjustStockOutputSchema = z.object({
  adjustedStockLevel: z.number().describe('The adjusted stock level after the sale.'),
  reasoning: z.string().describe('The AI reasoning behind the stock level adjustment.'),
});
export type AdjustStockOutput = z.infer<typeof AdjustStockOutputSchema>;

export async function adjustStock(input: AdjustStockInput): Promise<AdjustStockOutput> {
  return adjustStockFlow(input);
}

const adjustStockPrompt = ai.definePrompt({
  name: 'adjustStockPrompt',
  input: {schema: AdjustStockInputSchema},
  output: {schema: AdjustStockOutputSchema},
  prompt: `You are an AI assistant that helps sellers maintain accurate inventory counts.

A product with ID {{{productId}}} has had {{{quantitySold}}} units sold.

The current stock level is {{{currentStockLevel}}}.

Calculate the adjusted stock level after the sale and provide a brief reasoning for the adjustment.

Consider potential factors like returns, damages, or other discrepancies that might affect the stock level.
`,
});

const adjustStockFlow = ai.defineFlow(
  {
    name: 'adjustStockFlow',
    inputSchema: AdjustStockInputSchema,
    outputSchema: AdjustStockOutputSchema,
  },
  async input => {
    const {output} = await adjustStockPrompt(input);
    return output!;
  }
);
