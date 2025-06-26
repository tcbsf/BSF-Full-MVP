import LoginForm from "@/components/auth/LoginForm";
import Logo from "@/components/Logo";

export default function LoginPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-sm flex flex-col items-center text-center gap-8">
        <Logo />
        <div className="w-full text-left">
           <h1 className="text-2xl font-headline font-bold text-center mb-1">Welcome Back</h1>
           <p className="text-muted-foreground text-center mb-6">Sign in to access your dashboard.</p>
           <LoginForm />
        </div>
      </div>
    </div>
  );
}
