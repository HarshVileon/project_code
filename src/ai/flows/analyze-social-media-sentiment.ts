'use server';

/**
 * @fileOverview Analyzes the sentiment of social media posts.
 *
 * - analyzeSocialMediaSentiment - A function that analyzes social media posts and returns a sentiment score.
 * - AnalyzeSocialMediaSentimentInput - The input type for the analyzeSocialMediaSentiment function.
 * - AnalyzeSocialMediaSentimentOutput - The return type for the analyzeSocialMediaSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSocialMediaSentimentInputSchema = z.object({
  text: z.string().describe('The social media post to analyze.'),
});
export type AnalyzeSocialMediaSentimentInput = z.infer<typeof AnalyzeSocialMediaSentimentInputSchema>;

const AnalyzeSocialMediaSentimentOutputSchema = z.object({
  sentimentScore: z
    .number()
    .describe(
      'The sentiment score of the social media post, ranging from -1 (negative) to 1 (positive).'
    ),
  sentiment: z
    .string()
    .describe('The sentiment of the social media post: Positive, Negative, or Neutral.'),
});
export type AnalyzeSocialMediaSentimentOutput = z.infer<typeof AnalyzeSocialMediaSentimentOutputSchema>;

export async function analyzeSocialMediaSentiment(
  input: AnalyzeSocialMediaSentimentInput
): Promise<AnalyzeSocialMediaSentimentOutput> {
  return analyzeSocialMediaSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSocialMediaSentimentPrompt',
  input: {schema: AnalyzeSocialMediaSentimentInputSchema},
  output: {schema: AnalyzeSocialMediaSentimentOutputSchema},
  prompt: `Analyze the sentiment of the following social media post. Try to understand sarcasm and nuanced expressions.

Post: {{{text}}}

Return a sentiment score between -1 and 1, and a sentiment classification of Positive, Negative, or Neutral.`,
});

const analyzeSocialMediaSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeSocialMediaSentimentFlow',
    inputSchema: AnalyzeSocialMediaSentimentInputSchema,
    outputSchema: AnalyzeSocialMediaSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
