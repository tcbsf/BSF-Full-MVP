"use client";

import { Suspense, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import TaxSummary from '@/components/dashboard/TaxSummary';
import PaymentPlan from '@/components/dashboard/PaymentPlan';
import Documents from '@/components/dashboard/Documents';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/components/auth/AuthProvider';

function DashboardContent() {
  const searchParams = useSearchParams();
  const { user } = useAuth();

  const federalTax = parseFloat(searchParams.get('federalTax') || '0');
  const stateTax = parseFloat(searchParams.get('stateTax') || '0');
  const effectiveRate = parseFloat(search_params.get('effectiveRate') || '0');
  const monthlyPayment = parseFloat(search_params.get('monthlyPayment') || '0');
  // Use user's display name if available, otherwise fallback to query param or 'Athlete'
  const name = user?.displayName?.split(' ')[0] || searchParams.get('name') || 'Athlete';
  const nilCompensation = (federalTax + stateTax) / (effectiveRate / 100) || 0;

  const hasTaxData = federalTax > 0 || stateTax > 0;

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-headline font-bold text-foreground mb-2">
        Welcome, {name}!
      </h1>
      <p className="text-muted-foreground font-body mb-8">
        Here's your personalized financial dashboard.
      </p>
      {hasTaxData ? (
        <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
            <TaxSummary
                federalTax={federalTax}
                stateTax={stateTax}
                effectiveRate={effectiveRate}
                nilCompensation={nilCompensation}
            />
            </div>
            <div className="lg:col-span-1">
            <PaymentPlan monthlyPayment={monthlyPayment} />
            </div>
            <div className="lg:col-span-3">
            <Documents />
            </div>
        </div>
      ) : (
        <div className="lg:col-span-3">
          <Documents />
        </div>
      )}
    </div>
  );
}

function DashboardSkeleton() {
    return (
        <div className="container py-12">
            <Skeleton className="h-9 w-64 mb-2" />
            <Skeleton className="h-6 w-96 mb-8" />
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Skeleton className="h-[400px] w-full" />
                </div>
                <div className="lg:col-span-1">
                     <Skeleton className="h-[400px] w-full" />
                </div>
                <div className="lg:col-span-3">
                    <Skeleton className="h-64 w-full" />
                </div>
            </div>
        </div>
    )
}

export default function DashboardPage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return <DashboardSkeleton />;
    }

  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
