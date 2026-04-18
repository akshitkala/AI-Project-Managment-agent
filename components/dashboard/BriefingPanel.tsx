import { Coffee, ShieldAlert, Target } from "lucide-react";

interface BriefingProps {
  topics: string[];
  sentiment: number; // 0–1
  openItems: number;
}

export function BriefingPanel({ topics, sentiment, openItems }: BriefingProps) {
  const sentimentLabel =
    sentiment > 0.7 ? "Excellent" : sentiment > 0.4 ? "Neutral" : "Risk Detected";

  const sentimentBarColor =
    sentiment > 0.7 ? "bg-green-500" : sentiment > 0.4 ? "bg-amber-400" : "bg-red-500";

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-6">
      <div>
        <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mb-1">
          Intelligence Summary
        </p>
        <h2 className="text-lg font-medium text-gray-800">Client Briefing</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Sentiment */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-500">
            <Coffee className="w-4 h-4" />
            <span className="text-xs font-mono uppercase tracking-widest">Sentiment</span>
          </div>
          <p className="text-lg font-medium text-gray-800">{sentimentLabel}</p>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-700 ${sentimentBarColor}`}
              style={{ width: `${Math.round(sentiment * 100)}%` }}
            />
          </div>
        </div>

        {/* Open Items */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-500">
            <ShieldAlert className="w-4 h-4" />
            <span className="text-xs font-mono uppercase tracking-widest">Active Flags</span>
          </div>
          <p className="text-lg font-medium text-gray-800">{openItems} Open Item{openItems !== 1 ? "s" : ""}</p>
          <p className="text-xs text-gray-500">
            {openItems === 0 ? "All clear" : "Requires attention soon"}
          </p>
        </div>

        {/* Core Themes */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-500">
            <Target className="w-4 h-4" />
            <span className="text-xs font-mono uppercase tracking-widest">Core Themes</span>
          </div>
          {topics.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {topics.map((t, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200"
                >
                  {t}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-500">No themes recorded yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
