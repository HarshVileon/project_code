import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-financial-news-sentiment.ts';
import '@/ai/flows/aggregate-sentiment-scores.ts';
import '@/ai/flows/analyze-social-media-sentiment.ts';
import '@/ai/flows/analyze-earnings-call-sentiment.ts';