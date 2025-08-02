
"use client";

import { useState, useMemo, ChangeEvent } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign } from "lucide-react";
import { Separator } from "../ui/separator";

interface MonthlyBudgetProps {
  monthlyFederalTax: number;
  monthlyStateTax: number;
  nilCompensation: number;
}

const budgetCategories = [
  { id: "apartmentRent", label: "Apartment Rent" },
  { id: "carPayment", label: "Car Payment" },
  { id: "carInsurance", label: "Car Insurance" },
  { id: "gas", label: "Gas" },
  { id: "mobilePhone", label: "Mobile Phone" },
  { id: "internet", label: "Internet" },
  { id: "food", label: "Food" },
  { id: "foodDelivery", label: "Food Delivery Services" },
  { id: "gaming", label: "Gaming Subscriptions" },
  { id: "streaming", label: "Streaming Subscriptions" },
  { id: "entertainment", label: "Entertainment" },
  { id: "clothing", label: "Shoes & Clothing" },
  { id: "misc", label: "Miscellaneous" },
  { id: "federalTaxes", label: "Federal Taxes" },
  { id: "stateTaxes", label: "State Taxes" },
  { id: "savings", label: "Savings" },
  { id: "ira", label: "IRA" },
];

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
};

const MonthlyBudget = ({ monthlyFederalTax, monthlyStateTax, nilCompensation }: MonthlyBudgetProps) => {
  const [budget, setBudget] = useState<Record<string, number>>({
    federalTaxes: parseFloat(monthlyFederalTax.toFixed(2)),
    stateTaxes: parseFloat(monthlyStateTax.toFixed(2)),
  });

  const handleBudgetChange = (e: ChangeEvent<HTMLInputElement>, categoryId: string) => {
    const value = e.target.value;
    // Allow empty input or valid number
    if (value === "" || !isNaN(parseFloat(value))) {
        setBudget(prev => ({
            ...prev,
            [categoryId]: value === "" ? 0 : parseFloat(value)
        }));
    }
  };

  const totalMonthlyExpenses = useMemo(() => {
    return Object.values(budget).reduce((acc, curr) => acc + (curr || 0), 0);
  }, [budget]);

  const totalMonthlyIncome = nilCompensation > 0 ? nilCompensation / 12 : 0;
  const availableForSavings = totalMonthlyIncome - totalMonthlyExpenses;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          Monthly Budget Planner
        </CardTitle>
        <CardDescription className="font-body">
          Enter your estimated monthly expenses to track your spending.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
          {budgetCategories.map(({ id, label }) => (
            <div key={id} className="space-y-2">
              <Label htmlFor={id}>{label}</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id={id}
                  type="number"
                  placeholder="0.00"
                  className="pl-8"
                  value={budget[id] || ""}
                  onChange={(e) => handleBudgetChange(e, id)}
                  disabled={id === "federalTaxes" || id === "stateTaxes"}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start bg-muted/50 py-4 px-6 mt-6 rounded-b-lg space-y-3">
        <div className="w-full flex justify-between items-center font-bold text-lg">
            <span>Total Monthly Expenses</span>
            <span>{formatCurrency(totalMonthlyExpenses)}</span>
        </div>
        <Separator />
        <div className="w-full flex justify-between items-center text-md">
            <span>Total Monthly Income</span>
            <span>{formatCurrency(totalMonthlyIncome)}</span>
        </div>
        <div className="w-full flex justify-between items-center font-bold text-lg">
            <span>Amount Available for Savings & Investment</span>
            <span className={availableForSavings < 0 ? "text-destructive" : ""}>
                {formatCurrency(availableForSavings)}
            </span>
        </div>
      </CardFooter>
    </Card>
  );
};

export default MonthlyBudget;
