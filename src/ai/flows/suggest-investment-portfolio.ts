'use server';

/**
 * @fileOverview AI-powered investment portfolio suggestion flow.
 *
 * - suggestInvestmentPortfolio - A function that suggests an investment portfolio based on user inputs.
 * - SuggestInvestmentPortfolioInput - The input type for the suggestInvestmentPortfolio function.
 * - SuggestInvestmentPortfolioOutput - The return type for the suggestInvestmentPortfolio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestInvestmentPortfolioInputSchema = z.object({
  investmentAmount: z
    .number()
    .describe('The total amount available for investment in INR.'),
  investmentPeriod: z
    .number()
    .describe('The investment period in years (e.g., 1, 3, 5).'),
  riskTolerance: z
    .enum(['low', 'medium', 'high'])
    .describe('The user risk tolerance level.'),
});
export type SuggestInvestmentPortfolioInput = z.infer<
  typeof SuggestInvestmentPortfolioInputSchema
>;

const SuggestInvestmentPortfolioOutputSchema = z.object({
  suggestedPortfolio: z.array(
    z.object({
      shareName: z.string().describe('The name of the Nifty share.'),
      percentage: z
        .number()
        .describe('The percentage of the total investment allocated to this share.'),
    })
  ),
  projectedIncome: z
    .number()
    .describe('The projected income after the investment period in INR.'),
  disclaimer: z
    .string()
    .describe(
      'A disclaimer explaining that the projections are estimates and actual returns may vary.'
    ),
});
export type SuggestInvestmentPortfolioOutput = z.infer<
  typeof SuggestInvestmentPortfolioOutputSchema
>;

export async function suggestInvestmentPortfolio(
  input: SuggestInvestmentPortfolioInput
): Promise<SuggestInvestmentPortfolioOutput> {
  return suggestInvestmentPortfolioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestInvestmentPortfolioPrompt',
  input: {schema: SuggestInvestmentPortfolioInputSchema},
  output: {schema: SuggestInvestmentPortfolioOutputSchema},
  prompt: `You are an expert financial advisor specializing in Nifty shares.

  Based on the user's investment amount ({{{investmentAmount}}} INR), investment period ({{{investmentPeriod}}} years), and risk tolerance ({{{riskTolerance}}}), suggest an investment portfolio of Nifty shares.

  Provide the suggested portfolio as an array of share names and the percentage of the total investment allocated to each share.

  Calculate and provide the projected income after the investment period. Assume no reinvestment of any dividends. Make reasonable assumptions about dividend yield and stock appreciation rates.

  Include a disclaimer explaining that the projections are estimates and actual returns may vary.

  Ensure the output is valid JSON.

  Here is the user input:
  Investment Amount: {{{investmentAmount}}}
  Investment Period: {{{investmentPeriod}}}
  Risk Tolerance: {{{riskTolerance}}}

  Your suggested portfolio and projected income:`,
});

const suggestInvestmentPortfolioFlow = ai.defineFlow(
  {
    name: 'suggestInvestmentPortfolioFlow',
    inputSchema: SuggestInvestmentPortfolioInputSchema,
    outputSchema: SuggestInvestmentPortfolioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
