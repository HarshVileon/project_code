// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview Analyzes earnings call transcripts to gauge investor sentiment.
 *
 * - analyzeEarningsCallSentiment - A function that handles the sentiment analysis of earnings call transcripts.
 * - AnalyzeEarningsCallSentimentInput - The input type for the analyzeEarningsCallSentiment function.
 * - AnalyzeEarningsCallSentimentOutput - The return type for the analyzeEarningsCallSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeEarningsCallSentimentInputSchema = z.object({
  transcript: z
    .string()
    .describe('The transcript of the earnings call.'),
});
export type AnalyzeEarningsCallSentimentInput = z.infer<
  typeof AnalyzeEarningsCallSentimentInputSchema
>;

const AnalyzeEarningsCallSentimentOutputSchema = z.object({
  sentimentScore: z
    .number()
    .describe(
      'A compound sentiment score for the earnings call transcript, between -1 (most negative) and +1 (most positive).'
    ),
  sentimentClassification: z
    .string()
    .describe('The sentiment classification of the earnings call transcript (Positive, Negative, or Neutral).'),
});
export type AnalyzeEarningsCallSentimentOutput = z.infer<
  typeof AnalyzeEarningsCallSentimentOutputSchema
>;

export async function analyzeEarningsCallSentiment(
  input: AnalyzeEarningsCallSentimentInput
): Promise<AnalyzeEarningsCallSentimentOutput> {
  return analyzeEarningsCallSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeEarningsCallSentimentPrompt',
  input: {schema: AnalyzeEarningsCallSentimentInputSchema},
  output: {schema: AnalyzeEarningsCallSentimentOutputSchema},
  prompt: `You are an AI expert in financial sentiment analysis.
  Analyze the following earnings call transcript and determine the overall sentiment.
  Return a sentiment score between -1 and 1, and classify the sentiment as Positive, Negative, or Neutral.

  Transcript: {{{transcript}}} `,
});

const analyzeEarningsCallSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeEarningsCallSentimentFlow',
    inputSchema: AnalyzeEarningsCallSentimentInputSchema,
    outputSchema: AnalyzeEarningsCallSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
