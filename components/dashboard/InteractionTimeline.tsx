interface Interaction {
  id: string;
  raw_note: string;
  topic?: string;
  status: string;
  created_at: string;
  sentiment: number;
}

function sentimentDotClass(sentiment: number): string {
  if (sentiment > 0.6) return "bg-green-500";
  if (sentiment > 0.3) return "bg-amber-400";
  return "bg-red-500";
}

export function InteractionTimeline({ interactions }: { interactions: Interaction[] }) {
  if (interactions.length === 0) {
    return (
      <div className="py-12 text-center space-y-2">
        <p className="text-sm text-gray-700">No interactions recorded yet.</p>
        <p className="text-xs text-gray-500">Log your first note above to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 relative before:absolute before:inset-0 before:left-[11px] before:w-[1px] before:bg-gray-200 before:pointer-events-none">
      {interactions.map((item) => (
        <div key={item.id} className="relative pl-10 group">
          {/* Timeline Dot */}
          <div className="absolute left-0 top-1.5 w-[23px] h-[23px] rounded-full bg-white border-2 border-gray-200 flex items-center justify-center group-hover:border-teal-700 group-hover:scale-110 transition-all z-10">
            <div className={`w-2 h-2 rounded-full ${sentimentDotClass(item.sentiment)}`} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-gray-800">
                  {item.topic || "Interaction"}
                </span>
                {item.status === "open" && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-100 uppercase">
                    Open
                  </span>
                )}
              </div>
              <span className="text-xs font-mono text-gray-500 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                {new Date(item.created_at).toLocaleDateString()}
              </span>
            </div>

            <p className="text-sm text-gray-700 leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all">
              {item.raw_note}
            </p>

            {item.topic && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500 border border-gray-200">
                #{item.topic.toLowerCase().replace(/\s+/g, "-")}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
