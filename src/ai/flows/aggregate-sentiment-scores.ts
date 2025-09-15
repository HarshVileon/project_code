// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Aggregates sentiment scores by ticker symbol and overall market using AI.
 *
 * - aggregateSentimentScores - A function that handles the aggregation of sentiment scores.
 * - AggregateSentimentScoresInput - The input type for the aggregateSentimentScores function.
 * - AggregateSentimentScoresOutput - The return type for the aggregateSentimentScores function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AggregateSentimentScoresInputSchema = z.object({
  tickerSymbol: z.string().describe('The ticker symbol to aggregate sentiment for.'),
  newsSentimentScores: z.array(z.number()).describe('Array of sentiment scores from news articles.'),
  socialMediaSentimentScores: z.array(z.number()).describe('Array of sentiment scores from social media posts.'),
  earningsCallSentimentScores: z.array(z.number()).describe('Array of sentiment scores from earnings call transcripts.'),
});
export type AggregateSentimentScoresInput = z.infer<
  typeof AggregateSentimentScoresInputSchema
>;

const AggregateSentimentScoresOutputSchema = z.object({
  overallSentimentScore: z
    .number()
    .describe('The aggregated sentiment score for the ticker symbol.'),
  sentimentBreakdown: z.object({
    newsSentiment: z.number().describe('The average sentiment score from news articles.'),
    socialMediaSentiment: z
      .number()
      .describe('The average sentiment score from social media posts.'),
    earningsCallSentiment: z
      .number()
      .describe('The average sentiment score from earnings call transcripts.'),
  }),
});

export type AggregateSentimentScoresOutput = z.infer<
  typeof AggregateSentimentScoresOutputSchema
>;

export async function aggregateSentimentScores(
  input: AggregateSentimentScoresInput
): Promise<AggregateSentimentScoresOutput> {
  return aggregateSentimentScoresFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aggregateSentimentScoresPrompt',
  input: {schema: AggregateSentimentScoresInputSchema},
  output: {schema: AggregateSentimentScoresOutputSchema},
  prompt: `You are a financial analyst. You are provided with sentiment scores from various sources (news, social media, earnings calls) for a given ticker symbol.
Your task is to aggregate these scores into an overall sentiment score and provide a breakdown of sentiment by source.

Ticker Symbol: {{{tickerSymbol}}}
News Sentiment Scores: {{{newsSentimentScores}}}
Social Media Sentiment Scores: {{{socialMediaSentimentScores}}}
Earnings Call Sentiment Scores: {{{earningsCallSentimentScores}}}

Consider the number of data points when calculating the average.

Output the overall sentiment score and the sentiment breakdown by source.`, // Changed to use Handlebars
});

const aggregateSentimentScoresFlow = ai.defineFlow(
  {
    name: 'aggregateSentimentScoresFlow',
    inputSchema: AggregateSentimentScoresInputSchema,
    outputSchema: AggregateSentimentScoresOutputSchema,
  },
  async input => {
    const {
      newsSentimentScores,
      socialMediaSentimentScores,
      earningsCallSentimentScores,
    } = input;

    // Calculate average sentiment scores for each source
    const newsSentiment = newsSentimentScores.length
      ? newsSentimentScores.reduce((sum, score) => sum + score, 0) / newsSentimentScores.length
      : 0;
    const socialMediaSentiment = socialMediaSentimentScores.length
      ? socialMediaSentimentScores.reduce((sum, score) => sum + score, 0) / socialMediaSentimentScores.length
      : 0;
    const earningsCallSentiment = earningsCallSentimentScores.length
      ? earningsCallSentimentScores.reduce((sum, score) => sum + score, 0) / earningsCallSentimentScores.length
      : 0;

    // Calculate overall sentiment score (simple average of the averages)
    const numberOfSources = [
      newsSentimentScores.length ? 1 : 0,
      socialMediaSentimentScores.length ? 1 : 0,
      earningsCallSentimentScores.length ? 1 : 0,
    ].reduce((sum, current) => sum + current, 0);

    const overallSentimentScore = numberOfSources
      ? (newsSentiment + socialMediaSentiment + earningsCallSentiment) / numberOfSources
      : 0;

    const output = {
      overallSentimentScore,
      sentimentBreakdown: {
        newsSentiment,
        socialMediaSentiment,
        earningsCallSentiment,
      },
    };

    return output;
  }
);
