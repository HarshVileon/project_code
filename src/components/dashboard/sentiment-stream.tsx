import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Newspaper, Twitter } from "lucide-react";
import type { StreamItem } from "@/lib/types";

const streamData: StreamItem[] = [
  { id: '1', source: 'news', ticker: '$AAPL', content: 'Apple unveils new M4 chip with groundbreaking AI capabilities, stock jumps 5%.', sentimentLabel: 'Positive', sentimentScore: 0.85 },
  { id: '2', source: 'social', ticker: '#Tesla', content: 'Another FSD update... still not seeing the value. When will my car actually drive itself? $TSLA is testing my patience.', sentimentLabel: 'Negative', sentimentScore: -0.6 },
  { id: '3', source: 'news', ticker: '$NVDA', content: 'Nvidia reports record earnings, beating analyst expectations on strong data center demand.', sentimentLabel: 'Positive', sentimentScore: 0.92 },
  { id: '4', source: 'social', ticker: '$GOOGL', content: 'Gemini 2.0 seems interesting but the demo was a bit underwhelming. Need to see more.', sentimentLabel: 'Neutral', sentimentScore: 0.1 },
  { id: '5', source: 'news', ticker: '$MSFT', content: 'Microsoft\'s acquisition of gaming studio faces regulatory hurdles in the EU.', sentimentLabel: 'Negative', sentimentScore: -0.4 },
  { id: '6', source: 'social', ticker: '$AMZN', content: 'Prime Day sales numbers are out and they look solid. Amazon continues to dominate e-commerce.', sentimentLabel: 'Positive', sentimentScore: 0.7 },
  { id: '7', source: 'news', ticker: '$META', content: 'Meta\'s new VR headset receives mixed reviews, citing high price and lack of killer apps.', sentimentLabel: 'Neutral', sentimentScore: -0.15 },
];

const sourceIcons = {
  news: <Newspaper className="h-5 w-5 text-muted-foreground" />,
  social: <Twitter className="h-5 w-5 text-muted-foreground" />,
  earnings: <Newspaper className="h-5 w-5 text-muted-foreground" />,
};

const sentimentColors = {
  Positive: 'bg-green-500/20 text-green-700 border-green-500/30',
  Negative: 'bg-red-500/20 text-red-700 border-red-500/30',
  Neutral: 'bg-gray-500/20 text-gray-700 border-gray-500/30',
};


export function SentimentStream() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Real-time Sentiment Stream</CardTitle>
        <CardDescription>
          Live feed of processed news and social media posts.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px]">
          <div className="space-y-4">
            {streamData.map((item) => (
              <div key={item.id} className="p-4 border rounded-lg bg-card hover:bg-muted/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div>{sourceIcons[item.source]}</div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">{item.content}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs font-semibold text-primary">{item.ticker}</p>
                      <Badge variant="outline" className={sentimentColors[item.sentimentLabel]}>
                        {item.sentimentLabel} ({item.sentimentScore.toFixed(2)})
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
