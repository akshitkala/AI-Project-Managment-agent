"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Send, Check, Edit2, Loader2 } from "lucide-react";

interface ExtractedData {
  topic: string;
  deadline: string | null;
  sentiment: number;
}

export function LogInput({ clientId }: { clientId: string }) {
  const [phase, setPhase] = useState<"input" | "loading" | "verify">("input");
  const [note, setNote] = useState("");
  const [extracted, setExtracted] = useState<ExtractedData | null>(null);
  const router = useRouter();

  const handleSubmit = async () => {
    if (!note.trim()) return;
    setPhase("loading");

    try {
      const res = await fetch("/api/log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rawNote: note, clientId }),
      });
      const data = await res.json();
      setExtracted(data.extracted);
      setPhase("verify");
    } catch (error) {
      setPhase("input");
    }
  };

  const handleConfirm = async () => {
    setPhase("input");
    setNote("");
    setExtracted(null);
    router.refresh(); // Re-run server component to pull fresh interactions from Supabase
  };

  return (
    <div className="bg-card border rounded-2xl p-6 shadow-sm">
      {phase === "input" && (
        <div className="space-y-4">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder="Log a client interaction (call, email, meeting)..."
            className="w-full min-h-[120px] p-4 rounded-xl border bg-muted/20 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none text-sm leading-relaxed"
          />
          <div className="flex justify-between items-center">
            <span className="text-xs text-muted-foreground">Press Cmd+Enter to log</span>
            <Button onClick={handleSubmit} disabled={!note.trim()} className="gap-2">
              <Send className="w-4 h-4" />
              Analyze Note
            </Button>
          </div>
        </div>
      )}

      {phase === "loading" && (
        <div className="h-[180px] flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground animate-pulse">
            Extracting Intelligence...
          </p>
        </div>
      )}

      {phase === "verify" && extracted && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-muted/30 border border-dashed border-border italic text-sm text-muted-foreground">
            "{note}"
          </div>

          <div className="space-y-4">
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Verify Extracted Intel</p>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-white border px-3 py-1.5 rounded-lg shadow-sm">
                <span className="text-[10px] text-muted-foreground uppercase font-semibold">Topic</span>
                <span className="text-sm font-medium">{extracted.topic}</span>
                <Edit2 className="w-3 h-3 text-muted-foreground/50 ml-1" />
              </div>

              <div className="flex items-center gap-2 bg-white border px-3 py-1.5 rounded-lg shadow-sm">
                <span className="text-[10px] text-muted-foreground uppercase font-semibold">Deadline</span>
                <span className="text-sm font-medium">{extracted.deadline || "None"}</span>
                <Edit2 className="w-3 h-3 text-muted-foreground/50 ml-1" />
              </div>

              <div className="flex items-center gap-2 bg-white border px-3 py-1.5 rounded-lg shadow-sm">
                <span className="text-[10px] text-muted-foreground uppercase font-semibold">Sentiment</span>
                <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-accent" 
                    style={{ width: `${extracted.sentiment * 100}%` }} 
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={handleConfirm} className="flex-1 gap-2">
              <Check className="w-4 h-4" />
              Confirm & Save Memory
            </Button>
            <Button onClick={() => setPhase("input")} variant="secondary">
              Edit Note
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
