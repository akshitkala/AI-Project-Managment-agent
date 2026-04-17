"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/Badge";
import { Search, Plus, LogOut, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function Navbar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  useEffect(() => {
    const search = async () => {
      if (query.length < 2) {
        setResults([]);
        return;
      }
      setIsSearching(true);
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setResults(data.results || []);
      setIsSearching(false);
    };

    const timer = setTimeout(search, 300);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <nav className="border-b bg-white/70 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between gap-8 max-w-7xl">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-secondary shadow-accent" />
          <span className="font-display text-2xl tracking-tight">ClientIQ</span>
        </Link>

        {/* Global Search Container */}
        <div className="hidden md:flex flex-1 max-w-md relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-accent transition-colors" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all clients & memories..."
            className="w-full h-11 pl-12 pr-4 rounded-full border bg-muted/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all text-sm"
          />

          {/* Search Dropdown */}
          {(results.length > 0 || isSearching) && (
            <div className="absolute top-full mt-2 left-0 right-0 bg-card border rounded-2xl shadow-2xl overflow-hidden z-[100] animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-2 border-b bg-muted/10 text-[10px] uppercase font-mono tracking-widest text-muted-foreground px-4">
                Intelligence Search
              </div>
              <div className="max-h-[400px] overflow-y-auto">
                {isSearching ? (
                  <div className="p-8 flex justify-center">
                    <Loader2 className="w-6 h-6 text-accent animate-spin" />
                  </div>
                ) : (
                  results.map((r, i) => (
                    <button 
                      key={i}
                      onClick={() => {
                        router.push(`/dashboard/clients/${r.clientId}`);
                        setQuery("");
                      }}
                      className="w-full text-left p-4 hover:bg-muted/50 transition-colors flex flex-col gap-1 border-b last:border-0"
                    >
                      <div className="flex justify-between">
                        <span className="font-semibold text-sm">{r.clientName}</span>
                        <span className="text-[10px] text-accent font-mono">{(r.relevance * 100).toFixed(0)}% match</span>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-1 italic">
                        {r.snippet}
                      </p>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-6">
          <Link href="/dashboard/clients/new">
            <button className="h-10 px-4 rounded-xl bg-accent text-white font-medium shadow-accent hover:shadow-accent-lg transition-all flex items-center gap-2 text-sm">
              <Plus className="w-4 h-4" />
              Add Client
            </button>
          </Link>
          
          <div className="h-8 w-[1px] bg-border mx-2 hidden sm:block" />
          
          <button 
            onClick={handleSignOut}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-2"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}
