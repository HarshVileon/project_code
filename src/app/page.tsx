import { Header } from "@/components/dashboard/header";
import { SentimentChart } from "@/components/dashboard/sentiment-chart";
import { SentimentStream } from "@/components/dashboard/sentiment-stream";
import { AnalysisDashboard } from "@/components/dashboard/analysis-dashboard";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <SentimentChart />
          <SentimentStream />
        </div>
        <div className="lg:col-span-1">
          <AnalysisDashboard />
        </div>
      </main>
    </div>
  );
}
