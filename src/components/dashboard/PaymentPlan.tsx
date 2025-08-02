
"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

interface PaymentPlanProps {
  monthlyFederalPayment: number;
  monthlyStatePayment: number;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

const PaymentPlan = ({ monthlyFederalPayment, monthlyStatePayment }: PaymentPlanProps) => {
  return (
    <Card className="h-full flex flex-col justify-between bg-primary text-primary-foreground">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Monthly Tax Savings Plan</CardTitle>
        <CardDescription className="font-body text-primary-foreground/80">
          Stay on track for your quarterly tax payments.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 text-center">
        <div>
            <p className="text-md text-primary-foreground/80">Monthly Federal Tax Savings</p>
            <p className="text-4xl font-bold tracking-tight">
            {formatCurrency(monthlyFederalPayment)}
            </p>
        </div>
        <Separator className="bg-primary-foreground/20" />
         <div>
            <p className="text-md text-primary-foreground/80">Monthly State Tax Savings</p>
            <p className="text-4xl font-bold tracking-tight">
            {formatCurrency(monthlyStatePayment)}
            </p>
        </div>
      </CardContent>
      <CardFooter>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              Set Up Automatic Payments
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Feature Coming Soon!</AlertDialogTitle>
              <AlertDialogDescription>
                We're working hard to integrate with our payment partners to
                enable automatic savings. Please check back later for updates.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogAction>Got it</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
};

export default PaymentPlan;
