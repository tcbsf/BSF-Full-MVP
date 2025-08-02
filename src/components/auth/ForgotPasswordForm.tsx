
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { sendPasswordResetEmail } from "firebase/auth";
import Link from "next/link";
import { z } from "zod";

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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const ForgotPasswordSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
});

type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;


function SubmitButton({ isPending }: { isPending: boolean }) {
  return (
    <Button type="submit" disabled={isPending} size="lg" className="w-full">
      {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Send Reset Link
    </Button>
  );
}

export default function ForgotPasswordForm() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const processForm = async (data: ForgotPasswordInput) => {
    setError(null);
    setSuccess(null);

    startTransition(async () => {
      try {
        await sendPasswordResetEmail(auth, data.email);
        setSuccess("Password reset link sent! Please check your email inbox.");
      } catch (e: any) {
        if (e.code === 'auth/user-not-found') {
             setSuccess("Password reset link sent! If your email is registered, you will receive a link.");
        } else {
             setError("An unexpected error occurred. Please try again later.");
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
        
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        {success && (
          <Alert variant="default" className="border-green-500 text-green-700 [&>svg]:text-green-700 dark:border-green-600 dark:text-green-400 dark:[&>svg]:text-green-400">
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}
        
        <div className="flex flex-col items-center gap-4 pt-2">
          <SubmitButton isPending={isPending} />
           <Button variant="link" asChild>
             <Link href="/login">Back to Sign In</Link>
          </Button>
        </div>
      </form>
    </Form>
  );
}
