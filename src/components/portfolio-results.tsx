'use client';

import type { SuggestInvestmentPortfolioOutput } from "@/ai/flows/suggest-investment-portfolio";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import AnimatedCounter from "./animated-counter";
import { Badge } from "./ui/badge";

type PortfolioResultsProps = {
  result: SuggestInvestmentPortfolioOutput | null;
  isLoading: boolean;
};

export default function PortfolioResults({ result, isLoading }: PortfolioResultsProps) {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-6">
          <div className="space-y-2">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-10 w-3/4" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
          <Skeleton className="h-16 w-full" />
        </div>
      );
    }

    if (result) {
      return (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div>
            <CardDescription>Projected Income</CardDescription>
            <p className="text-4xl font-bold text-accent">
              <span className="text-2xl font-semibold align-top">₹</span>
              <AnimatedCounter value={result.projectedIncome} />
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Suggested Portfolio</h3>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Share Name</TableHead>
                    <TableHead className="text-right">Allocation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.suggestedPortfolio.map((stock, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{stock.shareName}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="secondary">{stock.percentage}%</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          <p className="text-xs text-muted-foreground italic">
            {result.disclaimer}
          </p>
        </div>
      );
    }
    
    return (
      <div className="flex flex-col items-center justify-center text-center h-full">
        <div className="p-8 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">Your portfolio suggestion will appear here.</p>
        </div>
      </div>
    );
  };
  
  return (
    <Card className="w-full min-h-[500px] lg:min-h-[570px]">
       <CardHeader>
        <CardTitle>Your AI-Powered Portfolio</CardTitle>
        <CardDescription>
          Based on your inputs, here's a potential investment strategy.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
