import { Badge } from "@/components/ui/Badge";
import { Coffee, ShieldAlert, Target } from "lucide-react";

interface BriefingProps {
  topics: string[];
  sentiment: number;
  openItems: number;
}

export function BriefingPanel({ topics, sentiment, openItems }: BriefingProps) {
  return (
    <div className="bg-card border rounded-2xl p-8 shadow-md space-y-8 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full pointer-events-none" />

      <div className="space-y-4">
        <Badge pulse={true} className="bg-transparent border-none p-0">
          Client Briefing
        </Badge>
        <h2 className="text-3xl font-display">Intelligence Summary</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Coffee className="w-4 h-4" />
            <span className="text-xs font-mono uppercase tracking-widest">Sentiment</span>
          </div>
          <p className="text-2xl font-semibold tracking-tight">
            {sentiment > 0.7 ? "Excellent" : sentiment > 0.4 ? "Neutral" : "Risk Detected"}
          </p>
          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-accent transition-all duration-1000" 
              style={{ width: `${sentiment * 100}%` }} 
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <ShieldAlert className="w-4 h-4" />
            <span className="text-xs font-mono uppercase tracking-widest">Active Flags</span>
          </div>
          <p className="text-2xl font-semibold tracking-tight">{openItems} Open Items</p>
          <p className="text-xs text-muted-foreground">Requires attention soon</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Target className="w-4 h-4" />
            <span className="text-xs font-mono uppercase tracking-widest">Core Themes</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {topics.map((t, i) => (
              <Badge key={i} pulse={false} className="px-2 py-0.5 text-[9px] bg-muted/50 border-border text-muted-foreground">
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
