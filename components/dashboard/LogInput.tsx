"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send, Check, Loader2, AlertCircle } from "lucide-react";

interface ExtractedData {
  topic: string;
  deadline: string | null;
  sentiment: number;
}

export function LogInput({ clientId }: { clientId: string }) {
  const [phase, setPhase] = useState<"input" | "loading" | "verify">("input");
  const [note, setNote] = useState("");
  const [extracted, setExtracted] = useState<ExtractedData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async () => {
    if (!note.trim()) {
      setError("Please enter a note before submitting.");
      return;
    }
    setError(null);
    setPhase("loading");

    try {
      const res = await fetch("/api/log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rawNote: note, clientId }),
      });

      if (!res.ok) {
        throw new Error("Failed to analyze note.");
      }

      const data = await res.json();
      setExtracted(data.extracted);
      setPhase("verify");
    } catch {
      setError("Something went wrong. Please try again.");
      setPhase("input");
    }
  };

  const handleConfirm = async () => {
    setPhase("input");
    setNote("");
    setExtracted(null);
    setError(null);
    router.refresh();
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      {phase === "input" && (
        <div className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-100 text-red-800 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
          <textarea
            value={note}
            onChange={(e) => { setNote(e.target.value); if (error) setError(null); }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder="Log a client interaction (call, email, meeting)..."
            className="w-full min-h-[120px] px-3 py-2 rounded-md border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-700 transition-all resize-none text-sm leading-relaxed text-gray-700"
          />
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-500">Press Cmd+Enter to log</span>
            <button
              onClick={handleSubmit}
              disabled={!note.trim()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Analyze Note
            </button>
          </div>
        </div>
      )}

      {phase === "loading" && (
        <div className="h-[180px] flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-8 h-8 text-teal-700 animate-spin" />
          <p className="font-mono text-xs uppercase tracking-widest text-gray-500 animate-pulse">
            Extracting Intelligence...
          </p>
        </div>
      )}

      {phase === "verify" && extracted && (
        <div className="space-y-6">
          <div className="px-3 py-2 rounded-md bg-gray-50 border border-dashed border-gray-200 italic text-sm text-gray-700">
            "{note}"
          </div>

          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
              Verify Extracted Intel
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-1.5 rounded-lg shadow-sm">
                <span className="text-xs text-gray-500 uppercase font-medium">Topic</span>
                <span className="text-sm font-medium text-gray-800">{extracted.topic}</span>
              </div>

              <div className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-1.5 rounded-lg shadow-sm">
                <span className="text-xs text-gray-500 uppercase font-medium">Deadline</span>
                <span className="text-sm font-medium text-gray-800">
                  {extracted.deadline
                    ? new Date(extracted.deadline).toLocaleDateString()
                    : "None"}
                </span>
              </div>

              <div className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-1.5 rounded-lg shadow-sm">
                <span className="text-xs text-gray-500 uppercase font-medium">Sentiment</span>
                <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-700"
                    style={{ width: `${Math.round(extracted.sentiment * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleConfirm}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors cursor-pointer"
            >
              <Check className="w-4 h-4" />
              Confirm & Save Memory
            </button>
            <button
              onClick={() => { setPhase("input"); setError(null); }}
              className="px-4 py-2 rounded-lg border border-teal-700 text-teal-700 text-sm font-medium bg-white hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors cursor-pointer"
            >
              Edit Note
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
