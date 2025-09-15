"use client";

import type { ChartConfig } from "@/components/ui/chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Line, ComposedChart, Legend, ResponsiveContainer, Tooltip } from "recharts";
import type { ChartData } from "@/lib/types";

const chartData: ChartData[] = [
  { date: "Jan '24", price: 170, sentiment: 0.3 },
  { date: "Feb '24", price: 180, sentiment: 0.5 },
  { date: "Mar '24", price: 175, sentiment: -0.2 },
  { date: "Apr '24", price: 185, sentiment: 0.6 },
  { date: "May '24", price: 190, sentiment: 0.7 },
  { date: "Jun '24", price: 210, sentiment: 0.8 },
  { date: "Jul '24", price: 205, sentiment: 0.4 },
];

const chartConfig = {
  price: {
    label: "Price (USD)",
    color: "hsl(var(--chart-1))",
  },
  sentiment: {
    label: "Sentiment Score",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function SentimentChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sentiment vs. Price Trend for AAPL</CardTitle>
        <CardDescription>
          Correlation between aggregated sentiment and historical stock price.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ComposedChart data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value}
              />
              <YAxis
                yAxisId="left"
                dataKey="price"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => `$${value}`}
                domain={['dataMin - 10', 'dataMax + 10']}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                dataKey="sentiment"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                domain={[-1, 1]}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Legend />
              <Bar dataKey="price" yAxisId="left" fill="var(--color-price)" radius={4} />
              <Line type="monotone" dataKey="sentiment" yAxisId="right" stroke="var(--color-sentiment)" strokeWidth={2} dot={false} />
            </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
