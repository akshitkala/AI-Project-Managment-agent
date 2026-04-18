"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Send, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function ChatPanel({ clientId, clientName }: { clientId: string, clientName: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load persistent chat history from Supabase
    const fetchHistory = async () => {
      try {
        const res = await fetch(`/api/chat/${clientId}/history`, {
          headers: { "Content-Type": "application/json" },
        });
        if (res.ok) {
          const history = await res.json();
          setMessages(history);
        }
      } catch (e) {
        // History unavailable – start fresh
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

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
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

      setMessages(prev => [...prev, { role: 'assistant', content: "" }]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        aiContent += chunk;
        
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1].content = aiContent;
          return updated;
        });
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: "⚠️ Something went wrong. Please try again." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-card border rounded-2xl shadow-xl overflow-hidden relative">
      {/* Header */}
      <div className="p-4 border-b bg-muted/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center text-white shadow-accent">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight">Ask about {clientName}</h3>
            <p className="text-[10px] text-muted-foreground uppercase font-mono tracking-widest">Client Intelligence layer</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
            <p className="text-muted-foreground text-sm max-w-[200px]">
              Ask me anything about your history with {clientName}.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button onClick={() => setInput("What are the key preferences?")} className="text-[10px] px-3 py-1.5 rounded-full border border-border hover:border-accent/40 transition-colors">
                Key preferences?
              </button>
              <button onClick={() => setInput("Any upcoming deadlines?")} className="text-[10px] px-3 py-1.5 rounded-full border border-border hover:border-accent/40 transition-colors">
                Deadlines?
              </button>
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div 
            key={i}
            className={cn(
              "flex w-full",
              m.role === 'user' ? "justify-end" : "justify-start"
            )}
          >
            <div className={cn(
              "max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed",
              m.role === 'user' 
                ? "bg-gradient-to-br from-accent to-accent-secondary text-white shadow-accent rounded-tr-none" 
                : "bg-muted text-foreground rounded-tl-none border shadow-sm"
            )}>
              {m.content}
            </div>
          </div>
        ))}
        {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
          <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="bg-muted px-5 py-4 rounded-2xl rounded-tl-none border shadow-sm flex gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-accent/40 animate-bounce [animation-delay:-0.3s]" />
              <div className="w-1.5 h-1.5 rounded-full bg-accent/40 animate-bounce [animation-delay:-0.15s]" />
              <div className="w-1.5 h-1.5 rounded-full bg-accent/40 animate-bounce" />
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-muted/10">
        <div className="relative">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="w-full h-12 pl-4 pr-14 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center shadow-accent hover:brightness-110 disabled:grayscale transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
