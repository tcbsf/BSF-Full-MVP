
"use client";

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import TaxSummary from '@/components/dashboard/TaxSummary';
import PaymentPlan from '@/components/dashboard/PaymentPlan';
import Documents from '@/components/dashboard/Documents';
import MonthlyBudget from '@/components/dashboard/MonthlyBudget';
import { Skeleton } from '@/components/ui/skeleton';
import { usStates } from '@/lib/constants';

const noTaxStates = ["AK", "FL", "NV", "NH", "SD", "TN", "TX", "WA", "WY"];

function DashboardContent() {
  const searchParams = useSearchParams();

  const federalTax = parseFloat(searchParams.get('federalTax') || '0');
  const stateTax = parseFloat(searchParams.get('stateTax') || '0');
  const effectiveRate = parseFloat(searchParams.get('effectiveRate') || '0');
  const monthlyFederalPayment = federalTax / 12;
  const monthlyStatePayment = stateTax / 12;
  const nilCompensation = parseFloat(searchParams.get('nilCompensation') || '0');
  const fullName = searchParams.get('name') || 'Athlete';
  const name = fullName.split(' ')[0];
  const ssn = searchParams.get('ssn') || '';
  const address = searchParams.get('address') || '';
  const estimatedTax = (federalTax / 4).toFixed(2);
  
  const stateAbbreviation = usStates.find(s => address.includes(s.label))?.value;
  const isNoTaxState = stateAbbreviation ? noTaxStates.includes(stateAbbreviation) : false;
  
  const hasTaxData = federalTax > 0 || stateTax > 0;

  const userData = {
      name: fullName,
      ssn,
      address,
      estimatedTax,
  }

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
                isNoTaxState={isNoTaxState}
            />
            </div>
            <div className="lg:col-span-1">
            <PaymentPlan 
                monthlyFederalPayment={monthlyFederalPayment}
                monthlyStatePayment={monthlyStatePayment} 
            />
            </div>
            <div className="lg:col-span-3">
              <MonthlyBudget 
                monthlyFederalTax={monthlyFederalPayment} 
                monthlyStateTax={monthlyStatePayment}
                nilCompensation={nilCompensation} 
              />
            </div>
            <div className="lg:col-span-3">
            <Documents user={userData}/>
            </div>
        </div>
      ) : (
        <div className="lg:col-span-3">
          <Documents user={userData}/>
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
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
