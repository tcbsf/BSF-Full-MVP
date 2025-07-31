
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { LoginSchema, type LoginInput } from "@/lib/schemas";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/components/auth/AuthProvider";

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

function SubmitButton({ isPending, disabled }: { isPending: boolean, disabled: boolean }) {
  return (
    <Button type="submit" disabled={isPending || disabled} size="lg" className="w-full">
      {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Sign In
    </Button>
  );
}

export default function LoginForm() {
  const router = useRouter();
  const { isFirebaseConfigured } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const processForm = async (data: LoginInput) => {
    setError(null);
    if (!isFirebaseConfigured) {
      setError("Firebase is not configured. Please add your project credentials to the .env.local file and restart the development server.");
      return;
    }
    startTransition(async () => {
      try {
        await signInWithEmailAndPassword(auth, data.email, data.password);
        router.push("/dashboard");
      } catch (e: any) {
        if (e.code === 'auth/invalid-api-key') {
          setError("Firebase API Key is not valid. Please check your .env.local file and Firebase project settings.");
        } else if (e.code === 'auth/invalid-credential' || e.code === 'auth/wrong-password' || e.code === 'auth/user-not-found') {
          setError("Invalid email or password. Please try again.");
        } else if (e.code === 'auth/configuration-not-found') {
            setError("Firebase is not configured correctly. Please check your project credentials.");
        }
        else {
          setError("An unexpected error occurred. Please try again later.");
          console.error(e);
        }
      }
    });
  };

  const allFieldsDisabled = !isFirebaseConfigured;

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
                  <Input placeholder="student@university.edu" {...field} disabled={allFieldsDisabled} />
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
                  <Input type="password" placeholder="••••••••" {...field} disabled={allFieldsDisabled}/>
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

        {!isFirebaseConfigured && (
            <Alert variant="destructive">
                <AlertTitle>Firebase Not Configured</AlertTitle>
                <AlertDescription>
                Login is disabled. Please add your Firebase project credentials to the .env.local file and restart the server.
                </AlertDescription>
            </Alert>
        )}
        
        <div className="flex flex-col items-center gap-4 pt-2">
          <SubmitButton isPending={isPending} disabled={allFieldsDisabled} />
          <Button variant="link" asChild>
             <Link href="/register">Don't have an account? Sign Up</Link>
          </Button>
        </div>
      </form>
    </Form>
  );
}
