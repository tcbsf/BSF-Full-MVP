// lib/estimateTaxes.ts

import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function estimateTaxes(nilAmount: number): Promise<string> {
  const response = await openai.chat.completions.create({
    model: "gpt-4", // or "gpt-3.5-turbo" if you prefer
    messages: [
      {
        role: "system",
        content: "You are a financial assistant that calculates estimated quarterly federal and state taxes for student-athletes earning NIL income.",
      },
      {
        role: "user",
        content: `The athlete has NIL income of $${nilAmount}. Estimate their federal and state quarterly tax payments.`,
      },
    ],
    temperature: 0.7,
  });

  return response.choices[0].message.content || "No response received.";
}
