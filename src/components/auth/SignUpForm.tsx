
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { DollarSign, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";

import { SignUpSchema, type SignUpInput } from "@/lib/schemas";
import { getTaxEstimation } from "@/lib/actions";
import { usStates, academicYears } from "@/lib/constants";
import { auth } from "@/lib/firebase";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "../ui/label";

function SubmitButton({ isPending, disabled }: { isPending: boolean, disabled?: boolean }) {
  return (
    <Button type="submit" disabled={isPending || disabled} size="lg">
      {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Calculate, Register & Continue
    </Button>
  );
}

export default function SignUpForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const form = useForm<SignUpInput>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      name: "",
      streetAddress: "",
      city: "",
      state: "",
      zipCode: "",
      ssn: "",
      school: "",
      sport: "",
      position: "",
      year: "",
      nilCompensation: undefined,
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
    },
  });

  const watchAgreeToTerms = form.watch("agreeToTerms");

  const processForm = async (data: SignUpInput) => {
    setError(null);
    
    startTransition(async () => {
      try {
        const estimationResult = await getTaxEstimation({
          nilCompensation: data.nilCompensation,
          state: data.state,
        });

        if (estimationResult.error) {
            setError(estimationResult.error);
            return;
        }

        await createUserWithEmailAndPassword(auth, data.email, data.password);

        const totalTax = estimationResult.federalTaxEstimate + estimationResult.stateTaxEstimate;
        const monthlyPayment = totalTax / 12;
        const fullAddress = `${data.streetAddress}, ${data.city}, ${data.state} ${data.zipCode}`;

        const queryParams = new URLSearchParams({
          name: data.name,
          ssn: data.ssn,
          address: fullAddress,
          federalTax: estimationResult.federalTaxEstimate.toFixed(2),
          stateTax: estimationResult.stateTaxEstimate.toFixed(2),
          effectiveRate: estimationResult.effectiveTaxRate.toFixed(2),
          monthlyPayment: monthlyPayment.toFixed(2),
          nilCompensation: data.nilCompensation.toString(),
        });

        router.push(`/dashboard?${queryParams.toString()}`);

      } catch (e: any) {
        if (e.code === 'auth/email-already-in-use') {
          setError("This email is already registered. Please use the login page.");
        } else {
          setError("An unexpected error occurred during registration. Please try again.");
          console.error(e);
        }
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(processForm)} className="space-y-4">
        
        <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
            <FormItem>
            <FormLabel>Name</FormLabel>
            <FormControl>
                <Input placeholder="Michael Jordan" {...field} />
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />
        <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
            <FormItem>
            <FormLabel>Email Address</FormLabel>
            <FormControl>
                <Input placeholder="student@university.edu" {...field} />
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />
        <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
        />
        <FormField
        control={form.control}
        name="streetAddress"
        render={({ field }) => (
            <FormItem>
            <FormLabel>Address</FormLabel>
            <FormControl>
                <Textarea placeholder="123 Main Street" {...field} />
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
            <FormItem>
                <FormControl>
                <Input placeholder="City" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
            <FormItem>
                <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
                >
                <FormControl>
                    <SelectTrigger>
                    <SelectValue placeholder="State" />
                    </SelectTrigger>
                </FormControl>
                <SelectContent>
                    {usStates.map((state) => (
                    <SelectItem key={state.value} value={state.value}>
                        {state.label}
                    </SelectItem>
                    ))}
                </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="zipCode"
            render={({ field }) => (
            <FormItem>
                <FormControl>
                <Input placeholder="Zip Code" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        </div>
        <FormField
        control={form.control}
        name="ssn"
        render={({ field }) => (
            <FormItem>
            <FormLabel>Social Security Number</FormLabel>
            <FormControl>
                <Input placeholder="XXX-XX-XXXX" {...field} />
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />
        <FormField
        control={form.control}
        name="school"
        render={({ field }) => (
            <FormItem>
            <FormLabel>School</FormLabel>
            <FormControl>
                <Input placeholder="University of North Carolina" {...field} />
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />
        <FormField
        control={form.control}
        name="sport"
        render={({ field }) => (
            <FormItem>
            <FormLabel>Sport</FormLabel>
            <FormControl>
                <Input placeholder="Basketball" {...field} />
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />
        <FormField
        control={form.control}
        name="position"
        render={({ field }) => (
            <FormItem>
            <FormLabel>Position</FormLabel>
            <FormControl>
                <Input placeholder="Shooting Guard" {...field} />
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />
        <FormField
        control={form.control}
        name="year"
        render={({ field }) => (
            <FormItem>
            <FormLabel>Year</FormLabel>
            <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
            >
                <FormControl>
                <SelectTrigger>
                    <SelectValue placeholder="Select your academic year" />
                </SelectTrigger>
                </FormControl>
                <SelectContent>
                {academicYears.map((year) => (
                    <SelectItem key={year} value={year}>
                    {year}
                    </SelectItem>
                ))}
                </SelectContent>
            </Select>
            <FormMessage />
            </FormItem>
        )}
        />
        <FormField
        control={form.control}
        name="nilCompensation"
        render={({ field }) => (
            <FormItem>
            <FormLabel>NIL Compensation Amount</FormLabel>
            <FormControl>
                <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    type="number"
                    placeholder="50000"
                    className="pl-8"
                    {...field}
                    value={field.value ?? ''}
                    onChange={(e) => field.onChange(e.target.value === '' ? undefined : e.target.valueAsNumber)}
                />
                </div>
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />
        
        <FormField
        control={form.control}
        name="phone"
        render={({ field }) => (
            <FormItem>
            <FormLabel>Phone Number</FormLabel>
            <FormControl>
                <Input placeholder="(123) 456-7890" {...field} />
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />

        {error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        <FormField
          control={form.control}
          name="agreeToTerms"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <Label htmlFor="terms" className="font-normal">
                  I agree to the{" "}
                  <Link href="/terms" target="_blank" rel="noopener noreferrer" className="underline text-primary hover:text-primary/80">
                    Terms & Conditions
                  </Link>
                </Label>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <div className="flex justify-center pt-2">
          <SubmitButton isPending={isPending} disabled={!watchAgreeToTerms} />
        </div>
      </form>
    </Form>
  );
}
