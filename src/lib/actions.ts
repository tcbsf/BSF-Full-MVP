'use server';

import { z } from "zod";
import { SignUpSchema, type SignUpInput } from "./schemas";
import { estimateNILTaxes, type EstimateNILTaxesOutput } from "@/ai/flows/estimate-nil-taxes";
import { redirect } from "next/navigation";
import { usStates } from "./constants";

interface FormState {
  message: string;
  errors?: Record<keyof SignUpInput, string>;
  data?: EstimateNILTaxesOutput & { monthlyPayment: number };
}

export async function registerAndEstimate(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    const parsed = SignUpSchema.safeParse(
      Object.fromEntries(formData.entries())
    );

    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const error of parsed.error.errors) {
        errors[error.path[0]] = error.message;
      }
      return {
        message: "Invalid form data. Please correct the errors and try again.",
        errors: errors as Record<keyof SignUpInput, string>,
      };
    }

    const { nilCompensation, state } = parsed.data;

    const stateFullName = usStates.find(s => s.value === state)?.label || state;

    const estimationResult = await estimateNILTaxes({
      nilCompensation,
      state: stateFullName,
    });

    const totalTax = estimationResult.federalTaxEstimate + estimationResult.stateTaxEstimate;
    const monthlyPayment = totalTax / 12;

    const queryParams = new URLSearchParams({
      federalTax: estimationResult.federalTaxEstimate.toFixed(2),
      stateTax: estimationResult.stateTaxEstimate.toFixed(2),
      effectiveRate: estimationResult.effectiveTaxRate.toFixed(2),
      monthlyPayment: monthlyPayment.toFixed(2),
      name: parsed.data.name.split(' ')[0], // Pass first name for personalization
    });

    redirect(`/dashboard?${queryParams.toString()}`);

  } catch (e: any) {
    // This is a special error thrown by Next.js's redirect function.
    // We must re-throw it to allow the redirect to happen.
    if (e.digest?.startsWith('NEXT_REDIRECT')) {
      throw e;
    }

    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
    return {
      message: `Failed to estimate taxes: ${errorMessage}`,
    };
  }
}
