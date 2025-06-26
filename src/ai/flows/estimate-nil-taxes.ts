'use server';

/**
 * @fileOverview An AI agent for estimating federal and state taxes based on NIL income for college athletes.
 *
 * - estimateNILTaxes - A function that handles the tax estimation process.
 * - EstimateNILTaxesInput - The input type for the estimateNILTaxes function.
 * - EstimateNILTaxesOutput - The return type for the estimateNILTaxes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EstimateNILTaxesInputSchema = z.object({
  nilCompensation: z
    .number()
    .describe('The total NIL compensation amount received by the athlete.'),
  state: z.string().describe('The state in which the athlete resides.'),
});
export type EstimateNILTaxesInput = z.infer<typeof EstimateNILTaxesInputSchema>;

const EstimateNILTaxesOutputSchema = z.object({
  federalTaxEstimate: z
    .number()
    .describe('The estimated federal tax liability.'),
  stateTaxEstimate: z
    .number()
    .describe('The estimated state tax liability.'),
  effectiveTaxRate: z
    .number()
    .describe('The effective tax rate as a percentage.'),
});
export type EstimateNILTaxesOutput = z.infer<typeof EstimateNILTaxesOutputSchema>;

export async function estimateNILTaxes(input: EstimateNILTaxesInput): Promise<EstimateNILTaxesOutput> {
  return estimateNILTaxesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'estimateNILTaxesPrompt',
  input: {schema: EstimateNILTaxesInputSchema},
  output: {schema: EstimateNILTaxesOutputSchema},
  prompt: `You are a financial advisor specializing in NIL compensation for college athletes.

  Based on the athlete's reported NIL income and state of residence, estimate their federal and state tax liabilities.
  Also compute the effective tax rate as a percentage.

  NIL Compensation: {{{nilCompensation}}}
  State of Residence: {{{state}}}

  Provide the estimates and effective tax rate, taking into account standard deductions and any relevant state tax laws.`,
});

const estimateNILTaxesFlow = ai.defineFlow(
  {
    name: 'estimateNILTaxesFlow',
    inputSchema: EstimateNILTaxesInputSchema,
    outputSchema: EstimateNILTaxesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
