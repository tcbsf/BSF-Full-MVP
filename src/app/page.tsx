import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ShieldCheck, FileText, BarChart } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Athlete Verification',
    description: 'Confirm your status as a NIL athlete securely using your school-issued email.',
  },
  {
    icon: <BarChart className="h-10 w-10 text-primary" />,
    title: 'Smart Tax Estimation',
    description: 'Our AI-powered tool estimates your federal and state taxes based on your NIL income.',
  },
  {
    icon: <CheckCircle className="h-10 w-10 text-primary" />,
    title: 'Automated Savings',
    description: 'Set up a monthly tax savings plan with automatic withdrawals to stay ahead of deadlines.',
  },
  {
    icon: <FileText className="h-10 w-10 text-primary" />,
    title: 'Easy Document Management',
    description: 'Access all your transaction documents and tax forms in one secure place.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center">
      <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Win the Financial Game
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground font-body">
              Boxscore Financial is the ultimate financial playbook for college athletes. We handle your NIL tax obligations so you can focus on your performance.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg">
                <Link href="/register">Get Started Today</Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link href="#features">Learn More &rarr;</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="w-full py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
              Your Financial MVP Awaits
            </h2>
            <p className="mt-4 text-lg text-muted-foreground font-body">
              Everything you need to manage your NIL earnings and taxes, all in one platform.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
                    {feature.icon}
                  </div>
                  <CardTitle className="mt-4 font-headline">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground font-body">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="w-full py-10 bg-card">
        <div className="container mx-auto text-center text-muted-foreground font-body">
          <p>&copy; {new Date().getFullYear()} Boxscore Financial. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
