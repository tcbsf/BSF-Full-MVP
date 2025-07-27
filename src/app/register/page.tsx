"use client";

import SignUpForm from "@/components/auth/SignUpForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Logo from "@/components/Logo";

export default function RegisterPage() {
  
  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-2xl flex flex-col items-center text-center gap-8">
        <Logo />
         <div className="text-center">
            <h1 className="text-3xl font-bold font-headline">Create Your Account</h1>
        </div>
        <Tabs defaultValue="info" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="info">Info</TabsTrigger>
            <TabsTrigger value="pay" disabled>Pay The Man</TabsTrigger>
            <TabsTrigger value="live" disabled>Live Large</TabsTrigger>
            <TabsTrigger value="savings" disabled>Savings & Investment</TabsTrigger>
          </TabsList>
          <TabsContent value="info">
            <div className="mt-8 text-left">
              <SignUpForm />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
const handleCalculate = async () => {
  console.log("✅ OpenAI estimateTaxes handler called"); // Add this line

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
