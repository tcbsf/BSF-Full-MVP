
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { TrendingUp, Scale, Percent, Landmark } from "lucide-react";
import { Pie, PieChart, Cell } from "recharts";

interface TaxSummaryProps {
  federalTax: number;
  stateTax: number;
  effectiveRate: number;
  nilCompensation: number;
  isNoTaxState: boolean;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

const TaxSummary = ({ federalTax, stateTax, effectiveRate, nilCompensation, isNoTaxState }: TaxSummaryProps) => {
  const totalTax = federalTax + stateTax;
  const chartData = [
    { name: "Federal Tax", value: federalTax, fill: "hsl(var(--chart-1))" },
  ];

  if (!isNoTaxState) {
    chartData.push({ name: "State Tax", value: stateTax, fill: "hsl(var(--chart-2))" });
  }


  const chartConfig = {
    federal: {
      label: "Federal Tax",
      color: "hsl(var(--chart-1))",
    },
    state: {
      label: "State Tax",
      color: "hsl(var(--chart-2))",
    },
  } satisfies ChartConfig;

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Tax Estimation Summary</CardTitle>
        <CardDescription className="font-body">
          Based on an annual NIL income of {formatCurrency(nilCompensation)}.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col lg:flex-row items-center gap-8">
        <div className="w-full lg:w-1/2 h-[250px]">
          <ChartContainer config={chartConfig} className="w-full h-full">
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} strokeWidth={5}>
                {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        </div>
        <div className="w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="flex items-start gap-4 p-4 rounded-lg bg-secondary">
                <div className="p-2 bg-background rounded-md">
                    <Scale className="w-6 h-6 text-primary" />
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Federal Tax</p>
                    <p className="text-xl font-bold">{formatCurrency(federalTax)}</p>
                </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-lg bg-secondary">
                <div className="p-2 bg-background rounded-md">
                    <Landmark className="w-6 h-6 text-primary" />
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">State Tax</p>
                    <p className="text-xl font-bold">{isNoTaxState ? 'N/A' : formatCurrency(stateTax)}</p>
                </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-lg bg-secondary">
                <div className="p-2 bg-background rounded-md">
                    <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Total Estimated Tax</p>
                    <p className="text-xl font-bold">{formatCurrency(totalTax)}</p>
                </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-lg bg-secondary">
                <div className="p-2 bg-background rounded-md">
                    <Percent className="w-6 h-6 text-primary" />
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Effective Tax Rate</p>
                    <p className="text-xl font-bold">{effectiveRate.toFixed(2)}%</p>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TaxSummary;
