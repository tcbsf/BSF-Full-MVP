import SignUpForm from "@/components/auth/SignUpForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Logo from "@/components/Logo";

export default function RegisterPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-2xl flex flex-col items-center text-center gap-8">
        <Logo />
        <Tabs defaultValue="info" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="info">Info</TabsTrigger>
            <TabsTrigger value="pay" disabled>Pay The Man</TabsTrigger>
            <TabsTrigger value="live" disabled>Live Large</TabsTrigger>
            <TabsTrigger value="savings" disabled>Savings & Investment</TabsTrigger>
          </TabsList>
          <TabsContent value="info">
            <div className="mt-8 text-left">
              <SignUpForm />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
