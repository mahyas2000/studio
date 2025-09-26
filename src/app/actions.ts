'use server';

import { suggestInvestmentPortfolio, SuggestInvestmentPortfolioInput } from "@/ai/flows/suggest-investment-portfolio";
import { z } from 'zod';

const formSchema = z.object({
  investmentAmount: z.coerce.number().min(1000, "Investment amount must be at least ₹1,000."),
  investmentPeriod: z.coerce.number().min(1, "Investment period must be at least 1 year."),
  riskTolerance: z.enum(['low', 'medium', 'high']),
});

export async function getPortfolioSuggestion(formData: FormData) {
  const rawData = {
    investmentAmount: formData.get('investmentAmount'),
    investmentPeriod: formData.get('investmentPeriod'),
    riskTolerance: formData.get('riskTolerance'),
  };

  const validationResult = formSchema.safeParse(rawData);

  if (!validationResult.success) {
    return { error: validationResult.error.errors.map(e => e.message).join(', ') };
  }

  const validatedData: SuggestInvestmentPortfolioInput = validationResult.data;

  try {
    const result = await suggestInvestmentPortfolio(validatedData);
    return { data: result };
  } catch (error) {
    console.error("AI flow failed:", error);
    return { error: 'Failed to get suggestion from AI. Please try again.' };
  }
}
