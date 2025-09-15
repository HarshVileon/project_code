import type { AnalyzeFinancialNewsSentimentOutput } from "@/ai/flows/analyze-financial-news-sentiment";

export type SentimentSource = 'news' | 'social' | 'earnings';

export interface SentimentResult extends AnalyzeFinancialNewsSentimentOutput {
  source: SentimentSource;
  content: string;
}

export interface StreamItem {
  id: string;
  source: SentimentSource;
  ticker: string;
  content: string;
  sentimentLabel: 'Positive' | 'Negative' | 'Neutral';
  sentimentScore: number;
}

export interface ChartData {
  date: string;
  price: number;
  sentiment: number;
}
