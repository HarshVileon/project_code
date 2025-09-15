"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Loader2, Plus, BarChart, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { analyzeFinancialNewsSentiment } from "@/ai/flows/analyze-financial-news-sentiment";
import { analyzeSocialMediaSentiment } from "@/ai/flows/analyze-social-media-sentiment";
import { analyzeEarningsCallSentiment } from "@/ai/flows/analyze-earnings-call-sentiment";
import { aggregateSentimentScores } from "@/ai/flows/aggregate-sentiment-scores";
import type { SentimentResult } from "@/lib/types";

type LoadingState = {
  news: boolean;
  social: boolean;
  earnings: boolean;
  aggregate: boolean;
};

export function AnalysisDashboard() {
  const { toast } = useToast();
  const [loading, setLoading] = useState<LoadingState>({ news: false, social: false, earnings: false, aggregate: false });
  
  const [newsHeadline, setNewsHeadline] = useState("");
  const [newsArticle, setNewsArticle] = useState("");
  const [socialPost, setSocialPost] = useState("");
  const [earningsTranscript, setEarningsTranscript] = useState("");
  
  const [scores, setScores] = useState<SentimentResult[]>([]);
  const [aggregatedResult, setAggregatedResult] = useState<any>(null);

  const handleAnalysis = async (type: 'news' | 'social' | 'earnings') => {
    setLoading(prev => ({ ...prev, [type]: true }));
    let result: SentimentResult | null = null;
    
    try {
      if (type === 'news') {
        if (!newsHeadline || !newsArticle) throw new Error("Headline and article are required.");
        const analysis = await analyzeFinancialNewsSentiment({ newsHeadline, newsArticle });
        result = { ...analysis, source: 'news', content: `${newsHeadline.substring(0, 50)}...` };
      } else if (type === 'social') {
        if (!socialPost) throw new Error("Social media post content is required.");
        const analysis = await analyzeSocialMediaSentiment({ text: socialPost });
        result = { sentimentScore: analysis.sentimentScore, sentimentLabel: analysis.sentiment as any, confidence: 1.0, source: 'social', content: `${socialPost.substring(0, 50)}...` };
      } else if (type === 'earnings') {
        if (!earningsTranscript) throw new Error("Earnings transcript is required.");
        const analysis = await analyzeEarningsCallSentiment({ transcript: earningsTranscript });
        result = { sentimentScore: analysis.sentimentScore, sentimentLabel: analysis.sentimentClassification as any, confidence: 1.0, source: 'earnings', content: `Transcript...` };
      }

      if (result) {
        setScores(prev => [...prev, result!]);
        toast({ title: "Analysis Complete", description: `Sentiment: ${result.sentimentLabel} (${result.sentimentScore.toFixed(2)})` });
      }
    } catch (error: any) {
      toast({ variant: 'destructive', title: "Analysis Failed", description: error.message });
    } finally {
      setLoading(prev => ({ ...prev, [type]: false }));
    }
  };
  
  const handleAggregation = async () => {
    if (scores.length === 0) {
      toast({ variant: 'destructive', title: "Aggregation Failed", description: "No scores to aggregate." });
      return;
    }
    setLoading(prev => ({ ...prev, aggregate: true }));
    try {
      const result = await aggregateSentimentScores({
        tickerSymbol: "AAPL",
        newsSentimentScores: scores.filter(s => s.source === 'news').map(s => s.sentimentScore),
        socialMediaSentimentScores: scores.filter(s => s.source === 'social').map(s => s.sentimentScore),
        earningsCallSentimentScores: scores.filter(s => s.source === 'earnings').map(s => s.sentimentScore),
      });
      setAggregatedResult(result);
    } catch (error: any) {
       toast({ variant: 'destructive', title: "Aggregation Failed", description: error.message });
    } finally {
        setLoading(prev => ({ ...prev, aggregate: false }));
    }
  };
  
  const clearScores = () => {
    setScores([]);
    setAggregatedResult(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Sentiment Analysis Engine</CardTitle>
          <CardDescription>
            Analyze text from various financial sources.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="news">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="news">News</TabsTrigger>
              <TabsTrigger value="social">Social Media</TabsTrigger>
              <TabsTrigger value="earnings">Earnings Call</TabsTrigger>
            </TabsList>
            <TabsContent value="news" className="space-y-4 pt-4">
              <Input placeholder="News Headline" value={newsHeadline} onChange={(e) => setNewsHeadline(e.target.value)} />
              <Textarea placeholder="News Article Content..." className="min-h-[150px]" value={newsArticle} onChange={(e) => setNewsArticle(e.target.value)} />
              <Button onClick={() => handleAnalysis('news')} disabled={loading.news} className="w-full">
                {loading.news ? <Loader2 className="animate-spin" /> : "Analyze News"}
              </Button>
            </TabsContent>
            <TabsContent value="social" className="space-y-4 pt-4">
              <Textarea placeholder="Social Media Post (e.g., from X)..." className="min-h-[150px]" value={socialPost} onChange={(e) => setSocialPost(e.target.value)} />
               <Button onClick={() => handleAnalysis('social')} disabled={loading.social} className="w-full">
                {loading.social ? <Loader2 className="animate-spin" /> : "Analyze Post"}
              </Button>
            </TabsContent>
            <TabsContent value="earnings" className="space-y-4 pt-4">
              <Textarea placeholder="Paste Earnings Call Transcript..." className="min-h-[150px]" value={earningsTranscript} onChange={(e) => setEarningsTranscript(e.target.value)} />
               <Button onClick={() => handleAnalysis('earnings')} disabled={loading.earnings} className="w-full">
                {loading.earnings ? <Loader2 className="animate-spin" /> : "Analyze Transcript"}
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Score Aggregator</CardTitle>
              <CardDescription>
                Collect and aggregate sentiment scores for a ticker.
              </CardDescription>
            </div>
            <Button variant="outline" size="icon" onClick={clearScores} disabled={scores.length === 0}>
                <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
            <ScrollArea className="h-[150px] border rounded-md p-2 space-y-2 bg-muted/30">
                {scores.length > 0 ? scores.map((score, index) => (
                    <div key={index} className="flex justify-between items-center p-2 rounded bg-card text-sm">
                       <span>{score.source.charAt(0).toUpperCase() + score.source.slice(1)}: {score.content}</span>
                       <Badge variant={score.sentimentLabel === 'Positive' ? 'default' : score.sentimentLabel === 'Negative' ? 'destructive' : 'secondary'}>{score.sentimentScore.toFixed(2)}</Badge>
                    </div>
                )) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground text-sm">No scores added yet.</div>
                )}
            </ScrollArea>
             <Button onClick={handleAggregation} disabled={loading.aggregate || scores.length === 0} className="w-full">
                {loading.aggregate ? <Loader2 className="animate-spin" /> : <><BarChart className="mr-2 h-4 w-4" /> Aggregate Scores</>}
            </Button>
            {aggregatedResult && (
                <div className="p-4 bg-muted/50 rounded-lg text-sm space-y-2">
                    <h4 className="font-semibold">Aggregation Result for AAPL:</h4>
                    <p><strong>Overall Sentiment:</strong> {aggregatedResult.overallSentimentScore.toFixed(3)}</p>
                    <div className="grid grid-cols-3 gap-2 text-center">
                        <div>
                            <p className="text-xs text-muted-foreground">News</p>
                            <p>{aggregatedResult.sentimentBreakdown.newsSentiment.toFixed(2)}</p>
                        </div>
                         <div>
                            <p className="text-xs text-muted-foreground">Social</p>
                            <p>{aggregatedResult.sentimentBreakdown.socialMediaSentiment.toFixed(2)}</p>
                        </div>
                         <div>
                            <p className="text-xs text-muted-foreground">Earnings</p>
                            <p>{aggregatedResult.sentimentBreakdown.earningsCallSentiment.toFixed(2)}</p>
                        </div>
                    </div>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
