import { CandlestickChart } from "lucide-react";

export function Header() {
  return (
    <header className="flex items-center h-16 px-4 md:px-8 border-b bg-card">
      <div className="flex items-center gap-2">
        <CandlestickChart className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold text-foreground">
          AlphaSent
        </h1>
      </div>
    </header>
  );
}
