'use client';

import { useState } from 'react';
import type { SuggestInvestmentPortfolioOutput } from '@/ai/flows/suggest-investment-portfolio';
import InvestmentForm from '@/components/investment-form';
import PortfolioResults from '@/components/portfolio-results';
import { getPortfolioSuggestion } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { NiftyNavigatorLogo } from '@/components/icons';

export default function NiftyNavigatorClient() {
  const [result, setResult] = useState<SuggestInvestmentPortfolioOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFormSubmit = async (data: FormData) => {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await getPortfolioSuggestion(data);
      if (response.error) {
        throw new Error(response.error);
      }
      setResult(response.data);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: error instanceof Error ? error.message : 'Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl space-y-8">
      <header className="text-center space-y-2">
        <div className="inline-block bg-primary/10 p-2 rounded-full">
          <NiftyNavigatorLogo className="h-12 w-12 text-primary" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Nifty Navigator
        </h1>
        <p className="text-muted-foreground sm:text-lg">
          Your AI-powered guide to Nifty share investments.
        </p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <InvestmentForm isSubmitting={isLoading} onSubmit={handleFormSubmit} />
        <PortfolioResults result={result} isLoading={isLoading} />
      </div>
    </div>
  );
}
