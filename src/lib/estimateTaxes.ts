// lib/estimateTaxes.ts

import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function estimateNILTaxes(input: EstimateNILTaxesInput) {
  const prompt = `Estimate federal and state taxes for an athlete with $${input.nilAmount} in NIL compensation. Respond in JSON like this: { "federalTaxEstimate": 12345, "stateTaxEstimate": 2345, "effectiveTaxRate": 0.25 }`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",  // or "gpt-3.5-turbo"
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
    }),
  });

  const data = await response.json();
  const content = data.choices[0].message.content;

  try {
    return JSON.parse(content); // assumes model replies in clean JSON
  } catch (err) {
    throw new Error("Failed to parse OpenAI response");
  }
}


  return response.choices[0].message.content || "No response received.";
}
