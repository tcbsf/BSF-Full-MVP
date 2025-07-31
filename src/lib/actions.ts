
'use server';

import { estimateNILTaxes, EstimateNILTaxesInput, EstimateNILTaxesOutput } from "@/lib/estimateTaxes";
import { usStates } from "./constants";

interface TaxEstimationResult extends EstimateNILTaxesOutput {
  error?: string;
}

export async function getTaxEstimation(
  input: { nilCompensation: number, state: string }
): Promise<TaxEstimationResult> {
  if (!process.env.OPENAI_API_KEY) {
    return {
      federalTaxEstimate: 0,
      stateTaxEstimate: 0,
      effectiveTaxRate: 0,
      error: "OpenAI API key missing. Please add OPENAI_API_KEY to your .env.local file.",
    };
  }

  try {
    const stateLabel = usStates.find(s => s.value === input.state)?.label || input.state;
    const estimationResult = await estimateNILTaxes({
      nilAmount: input.nilCompensation,
      state: stateLabel,
    });
    return estimationResult;
  } catch (e: any) {
    console.error(e);
    let errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
    if (errorMessage.includes('API key')) {
        errorMessage = "The OpenAI API key is not valid. Please check your .env.local file and OpenAI project settings.";
    }
    return {
        error: `Failed to estimate taxes: ${errorMessage}`,
        federalTaxEstimate: 0,
        stateTaxEstimate: 0,
        effectiveTaxRate: 0,
    };
  }
}
