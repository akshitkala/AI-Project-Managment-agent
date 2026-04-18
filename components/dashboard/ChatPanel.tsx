"use client";

import { useState, useEffect, useRef } from "react";
import { Send, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function ChatPanel({
  clientId,
  clientName,
}: {
  clientId: string;
  clientName: string;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch(`/api/chat/${clientId}/history`);
        if (res.ok) {
          const history = await res.json();
          setMessages(history);
        }
      } catch {
        // History unavailable — start fresh
      }
    };
    fetchHistory();
  }, [clientId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    setError(null);

    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await fetch(`/api/chat/${clientId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let aiContent = "";

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        aiContent += decoder.decode(value);
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: aiContent };
          return updated;
        });
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setMessages((prev) => prev.filter((m) => m.content !== ""));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b bg-gray-50 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-teal-700 flex items-center justify-center text-white">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-800">Ask about {clientName}</h3>
          <p className="text-xs text-gray-500 font-mono uppercase tracking-widest">
            Client Intelligence Layer
          </p>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-5 space-y-4 scroll-smooth"
      >
        {error && (
          <div className="text-center text-xs text-red-800 bg-red-50 border border-red-100 rounded-lg p-3">
            {error}
          </div>
        )}

        {messages.length === 0 && !error && (
          <div className="h-full flex flex-col items-center justify-center text-center gap-4">
            <p className="text-sm text-gray-700 max-w-[200px]">
              Ask me anything about your history with {clientName}.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setInput("What are the key preferences?")}
                className="text-xs px-3 py-1.5 rounded-full border border-gray-200 hover:border-teal-700/40 hover:text-teal-700 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                Key preferences?
              </button>
              <button
                onClick={() => setInput("Any upcoming deadlines?")}
                className="text-xs px-3 py-1.5 rounded-full border border-gray-200 hover:border-teal-700/40 hover:text-teal-700 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                Deadlines?
              </button>
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={cn("flex w-full", m.role === "user" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[85%] px-4 py-3 rounded-xl text-sm leading-relaxed",
                m.role === "user"
                  ? "bg-teal-700 text-white rounded-tr-none"
                  : "bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200"
              )}
            >
              {m.content || (
                <span className="flex gap-1.5 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" />
                </span>
              )}
            </div>
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
          <div className="flex justify-start">
            <div className="bg-gray-100 px-4 py-3 rounded-xl rounded-tl-none border border-gray-200 flex gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" />
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-gray-50">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            aria-label="Chat message input"
            className="w-full h-12 pl-4 pr-14 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-700 transition-all text-sm text-gray-700"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
            className="absolute right-2 top-2 w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
