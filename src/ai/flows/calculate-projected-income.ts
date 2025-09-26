// src/ai/flows/calculate-projected-income.ts
'use server';

/**
 * @fileOverview Calculates the projected income based on the investment portfolio and investment period.
 *
 * - calculateProjectedIncome - A function that calculates the projected income.
 * - CalculateProjectedIncomeInput - The input type for the calculateProjectedIncome function.
 * - CalculateProjectedIncomeOutput - The return type for the calculateProjectedIncome function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CalculateProjectedIncomeInputSchema = z.object({
  investmentAmount: z.number().describe('The total amount invested.'),
  investmentPeriod: z
    .number()
    .describe('The investment period in years (e.g., 1, 3, 5).'),
  portfolio: z
    .array(z.object({
      ticker: z.string().describe('The ticker symbol of the stock.'),
      percentage: z.number().describe('The percentage of investment in this stock.'),
    }))
    .describe('The suggested portfolio of Nifty shares and their investment percentages.'),
});
export type CalculateProjectedIncomeInput = z.infer<
  typeof CalculateProjectedIncomeInputSchema
>;

const CalculateProjectedIncomeOutputSchema = z.object({
  projectedIncome: z
    .number()
    .describe('The projected income after the investment period.'),
  riskDisclosure: z.string().describe('Disclaimer about the projection being an estimate.'),
});
export type CalculateProjectedIncomeOutput = z.infer<
  typeof CalculateProjectedIncomeOutputSchema
>;

export async function calculateProjectedIncome(
  input: CalculateProjectedIncomeInput
): Promise<CalculateProjectedIncomeOutput> {
  return calculateProjectedIncomeFlow(input);
}

const calculateProjectedIncomePrompt = ai.definePrompt({
  name: 'calculateProjectedIncomePrompt',
  input: {schema: CalculateProjectedIncomeInputSchema},
  output: {schema: CalculateProjectedIncomeOutputSchema},
  prompt: `You are an expert financial advisor. Given the following investment portfolio, calculate the projected income after the investment period.

Investment Amount: {{{investmentAmount}}}
Investment Period (years): {{{investmentPeriod}}}

Portfolio:
{{#each portfolio}}
  - {{ticker}}: {{percentage}}%
{{/each}}

Consider the average historical returns of Nifty shares to estimate the projected income. Account for risk and market volatility, assume no reinvestment of any dividends.

Include a risk disclosure stating that these are estimates and actual returns may vary.

Output only a valid JSON formatted strictly according to the schema.`,
});

const calculateProjectedIncomeFlow = ai.defineFlow(
  {
    name: 'calculateProjectedIncomeFlow',
    inputSchema: CalculateProjectedIncomeInputSchema,
    outputSchema: CalculateProjectedIncomeOutputSchema,
  },
  async input => {
    const {output} = await calculateProjectedIncomePrompt(input);
    return output!;
  }
);
