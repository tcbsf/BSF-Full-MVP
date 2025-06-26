'use server';

import { estimateNILTaxes, type EstimateNILTaxesOutput, EstimateNILTaxesInput } from "@/ai/flows/estimate-nil-taxes";

interface TaxEstimationResult extends EstimateNILTaxesOutput {
  error?: string;
}

export async function getTaxEstimation(
  input: EstimateNILTaxesInput
): Promise<TaxEstimationResult> {
  try {
    const estimationResult = await estimateNILTaxes(input);
    return estimationResult;
  } catch (e: any) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
    return {
        error: `Failed to estimate taxes: ${errorMessage}`,
        federalTaxEstimate: 0,
        stateTaxEstimate: 0,
        effectiveTaxRate: 0,
    };
  }
}
