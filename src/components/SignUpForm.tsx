"use client";

import { useState } from "react";
import { estimateTaxes } from "@/lib/estimateTaxes";

export default function SignUpForm() {
  const [nilAmount, setNilAmount] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCalculate = async () => {
    console.log( "✅ OpenAI estimateTaxes handler called");

    setLoading(true);
    setResult("");

    try {
      const parsedAmount = parseFloat(nilAmount);
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        setResult("Please enter a valid dollar amount.");
        return;
      }

      const response = await estimateTaxes(parsedAmount);
      setResult(response);
    } catch (error) {
      console.error("Error during tax estimation:", error);
      setResult("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6 space-y-4">
      <input
        type="number"
        value={nilAmount}
        onChange={(e) => setNilAmount(e.target.value)}
        placeholder="Enter NIL Compensation Amount"
        className="w-full p-3 border border-gray-300 rounded"
      />

      <button
        onClick={handleCalculate}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Calculating..." : "Calculate, Register & Continue"}
      </button>

      {result && (
        <div className="mt-4 bg-gray-100 p-4 rounded">
          <h3 className="text-lg font-semibold mb-2">Estimated Taxes:</h3>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}
