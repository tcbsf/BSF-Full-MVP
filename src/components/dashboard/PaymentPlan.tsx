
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
import { CalendarCheck } from "lucide-react";

interface PaymentPlanProps {
  monthlyPayment: number;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

const PaymentPlan = ({ monthlyPayment }: PaymentPlanProps) => {
  return (
    <Card className="h-full flex flex-col justify-between bg-primary text-primary-foreground">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Monthly Tax Savings Plan</CardTitle>
        <CardDescription className="font-body text-primary-foreground/80">
          Stay on track for your quarterly tax payments.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <div className="flex justify-center items-center mb-4">
          <CalendarCheck className="w-16 h-16 text-accent" />
        </div>
        <p className="text-lg text-primary-foreground/80">Recommended Monthly Tax Savings</p>
        <p className="text-5xl font-bold tracking-tight">
          {formatCurrency(monthlyPayment)}
        </p>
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
