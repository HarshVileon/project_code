'use server';
/**
 * @fileOverview An AI agent for analyzing the sentiment of financial news headlines and articles.
 *
 * - analyzeFinancialNewsSentiment - A function that analyzes the sentiment of financial news.
 * - AnalyzeFinancialNewsSentimentInput - The input type for the analyzeFinancialNewsSentiment function.
 * - AnalyzeFinancialNewsSentimentOutput - The return type for the analyzeFinancialNewsSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeFinancialNewsSentimentInputSchema = z.object({
  newsHeadline: z.string().describe('The headline of the financial news article.'),
  newsArticle: z.string().describe('The content of the financial news article.'),
});
export type AnalyzeFinancialNewsSentimentInput = z.infer<
  typeof AnalyzeFinancialNewsSentimentInputSchema
>;

const AnalyzeFinancialNewsSentimentOutputSchema = z.object({
  sentimentScore: z
    .number()
    .describe(
      `A normalized sentiment score between -1 (most negative) and +1 (most positive).
      Consider values between -0.2 and 0.2 as neutral.`
    ),
  sentimentLabel: z
    .enum(['Positive', 'Negative', 'Neutral'])
    .describe('The sentiment label (Positive, Negative, or Neutral).'),
  confidence: z.number().describe('The confidence level of the sentiment analysis.'),
});
export type AnalyzeFinancialNewsSentimentOutput = z.infer<
  typeof AnalyzeFinancialNewsSentimentOutputSchema
>;

export async function analyzeFinancialNewsSentiment(
  input: AnalyzeFinancialNewsSentimentInput
): Promise<AnalyzeFinancialNewsSentimentOutput> {
  return analyzeFinancialNewsSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeFinancialNewsSentimentPrompt',
  input: {schema: AnalyzeFinancialNewsSentimentInputSchema},
  output: {schema: AnalyzeFinancialNewsSentimentOutputSchema},
  prompt: `You are an AI assistant specializing in financial sentiment analysis.
  Analyze the sentiment of the following news headline and article, and classify it as Positive, Negative, or Neutral.
  Provide a normalized sentiment score between -1 (most negative) and +1 (most positive).
  Also, provide a confidence level for your analysis.

  News Headline: {{{newsHeadline}}}
  News Article: {{{newsArticle}}}

  Output the sentiment score, sentiment label, and confidence level in JSON format. Consider values between -0.2 and 0.2 as neutral.
  `,
});

const analyzeFinancialNewsSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeFinancialNewsSentimentFlow',
    inputSchema: AnalyzeFinancialNewsSentimentInputSchema,
    outputSchema: AnalyzeFinancialNewsSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
