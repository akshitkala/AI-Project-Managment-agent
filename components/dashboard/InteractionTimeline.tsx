import { Badge } from "@/components/ui/Badge";

interface Interaction {
  id: string;
  raw_note: string;
  topic?: string;
  status: string;
  created_at: string;
  sentiment: number;
}

export function InteractionTimeline({ interactions }: { interactions: Interaction[] }) {
  return (
    <div className="space-y-8 relative before:absolute before:inset-0 before:left-[11px] before:w-[1px] before:bg-border before:pointer-events-none">
      {interactions.map((item) => (
        <div key={item.id} className="relative pl-10 group">
          {/* Timeline Dot */}
          <div className="absolute left-0 top-1.5 w-[23px] h-[23px] rounded-full bg-background border-2 border-border flex items-center justify-center group-hover:border-accent group-hover:scale-110 transition-all z-10">
            <div 
              className="w-2 h-2 rounded-full" 
              style={{ backgroundColor: item.sentiment > 0.6 ? '#10b981' : item.sentiment > 0.3 ? '#f59e0b' : '#ef4444' }}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight">{item.topic || "Interaction"}</span>
                {item.status === 'open' && (
                  <Badge pulse={false} className="px-2 py-0.5 text-[9px] bg-red-50 text-red-600 border-red-100 uppercase">
                    Open
                  </Badge>
                )}
              </div>
              <span className="text-[10px] font-mono text-muted-foreground uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                {/* Manual format since I don't want to add deps yet */}
                {new Date(item.created_at).toLocaleDateString()}
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all">
              {item.raw_note}
            </p>

            {item.topic && (
              <div className="flex gap-2">
                <Badge pulse={false} className="bg-muted/30 border-border text-muted-foreground px-2 py-0.5 text-[9px]">
                  #{item.topic.toLowerCase().replace(/\s+/g, '-')}
                </Badge>
              </div>
            )}
          </div>
        </div>
      ))}

      {interactions.length === 0 && (
        <div className="py-12 text-center space-y-2">
          <p className="text-sm text-muted-foreground">No interactions recorded yet.</p>
          <p className="text-xs text-muted-foreground/50 font-mono underline cursor-pointer">Log your first note above</p>
        </div>
      )}
    </div>
  );
}
