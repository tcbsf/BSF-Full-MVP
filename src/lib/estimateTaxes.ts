
import { z } from 'zod';

export const EstimateNILTaxesInputSchema = z.object({
  nilAmount: z.number().describe('The total NIL compensation amount received by the athlete.'),
  state: z.string().describe('The state in which the athlete resides.'),
});
export type EstimateNILTaxesInput = z.infer<typeof EstimateNILTaxesInputSchema>;

export const EstimateNILTaxesOutputSchema = z.object({
  federalTaxEstimate: z.number().describe('The estimated federal tax liability.'),
  stateTaxEstimate: z.number().describe('The estimated state tax liability.'),
  effectiveTaxRate: z.number().describe('The effective tax rate as a percentage.'),
});
export type EstimateNILTaxesOutput = z.infer<typeof EstimateNILTaxesOutputSchema>;


export async function estimateNILTaxes(input: EstimateNILTaxesInput): Promise<EstimateNILTaxesOutput> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OpenAI API key not configured");
  }

  const prompt = `You are a financial advisor specializing in NIL compensation for college athletes. Based on an athlete's reported NIL income of $${input.nilAmount} and state of residence in ${input.state}, estimate their federal and state tax liabilities. Also compute the effective tax rate as a percentage. Respond in JSON format like this: { "federalTaxEstimate": 12345, "stateTaxEstimate": 2345, "effectiveTaxRate": 25.0 }. Take into account standard deductions and any relevant state tax laws.`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    const errorBody = await response.json();
    console.error("OpenAI API Error:", errorBody);
    throw new Error(errorBody.error?.message || "Failed to fetch from OpenAI");
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  try {
    const parsedContent = JSON.parse(content);
    // Ensure the output matches the schema, especially the effectiveTaxRate as a number
    if (typeof parsedContent.effectiveTaxRate === 'string') {
        parsedContent.effectiveTaxRate = parseFloat(parsedContent.effectiveTaxRate);
    }
    return EstimateNILTaxesOutputSchema.parse(parsedContent);
  } catch (e) {
    console.error("Could not parse OpenAI response or it did not match schema:", content, e);
    throw new Error("Could not parse OpenAI response or it did not match the expected format.");
  }
}
