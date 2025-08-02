
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import Logo from "@/components/Logo";

export default function ForgotPasswordPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-sm flex flex-col items-center text-center gap-8">
        <Logo />
        <div className="w-full text-left">
           <h1 className="text-2xl font-headline font-bold text-center mb-1">Forgot Your Password?</h1>
           <p className="text-muted-foreground text-center mb-6">No problem. Enter your email below to receive a reset link.</p>
           <ForgotPasswordForm />
        </div>
      </div>
    </div>
  );
}
