"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "../Logo";
import { Button } from "../ui/button";
import { useAuth } from "../auth/AuthProvider";
import { auth } from "@/lib/firebase";
import { Skeleton } from "../ui/skeleton";

const SignOutButton = () => {
  const router = useRouter();
  const handleSignOut = async () => {
    await auth.signOut();
    router.push('/');
  };
  return <Button variant="ghost" onClick={handleSignOut}>Sign Out</Button>;
};

const Header = () => {
    const { user, loading } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-4">
            {loading ? (
                <div className="flex items-center gap-4">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-10 w-24" />
                </div>
            ) : user ? (
                <>
                    <span className="text-sm font-medium hidden sm:inline">Hi, {user.displayName?.split(' ')[0] || 'Athlete'}!</span>
                    <SignOutButton />
                    <Button asChild>
                        <Link href="/dashboard">Dashboard</Link>
                    </Button>
                </>
            ) : (
                <>
                    <Button variant="ghost" asChild>
                        <Link href="/login">Sign In</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/register">Get Started</Link>
                    </Button>
                </>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;
