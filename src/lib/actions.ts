'use server';

import { estimateNILTaxes, type EstimateNILTaxesOutput, EstimateNILTaxesInput } from "@/ai/flows/estimate-nil-taxes";

interface TaxEstimationResult extends EstimateNILTaxesOutput {
  error?: string;
}

export async function getTaxEstimation(
  input: EstimateNILTaxesInput
): Promise<TaxEstimationResult> {
  if (!process.env.GOOGLE_API_KEY) {
    return {
        error: "The AI tax estimation service is not configured. Please add your GOOGLE_API_KEY to a .env.local file.",
        federalTaxEstimate: 0,
        stateTaxEstimate: 0,
        effectiveTaxRate: 0,
    };
  }
  
  try {
    const estimationResult = await estimateNILTaxes(input);
    return estimationResult;
  } catch (e: any) {
    console.error(e);
    let errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
    // Provide a more specific message for the precondition failed error.
    if (errorMessage.includes('FAILED_PRECONDITION')) {
        errorMessage = "The AI service is not configured correctly. Please ensure your GOOGLE_API_KEY is valid and has the Generative Language API enabled in your Google Cloud project.";
    }
    return {
        error: `Failed to estimate taxes: ${errorMessage}`,
        federalTaxEstimate: 0,
        stateTaxEstimate: 0,
        effectiveTaxRate: 0,
    };
  }
}
