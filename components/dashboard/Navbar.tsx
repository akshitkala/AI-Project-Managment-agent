"use client";

import { useState, useEffect, useRef } from "react";
import { Search, Plus, LogOut, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function Navbar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const search = async () => {
      if (query.length < 2) {
        setResults([]);
        setDropdownOpen(false);
        return;
      }
      setIsSearching(true);
      setDropdownOpen(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data.results || []);
      } catch {
        setResults([]);
      } finally {
        setIsSearching(false);
      }
    };

    const timer = setTimeout(search, 300);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <nav className="border-b bg-white/70 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between gap-8 max-w-7xl">
        <Link href="/dashboard" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-teal-700" />
          <span className="font-display text-xl font-semibold text-gray-900 tracking-tight">
            ClientIQ
          </span>
        </Link>

        {/* Global Search */}
        <div ref={searchRef} className="hidden md:flex flex-1 max-w-md relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-teal-700 transition-colors pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => { if (results.length > 0) setDropdownOpen(true); }}
            placeholder="Search all clients & memories..."
            className="w-full h-11 pl-12 pr-4 rounded-full border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-700 transition-all text-sm text-gray-700"
          />

          {dropdownOpen && (results.length > 0 || isSearching) && (
            <div className="absolute top-full mt-2 left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-[100]">
              <div className="p-2 border-b bg-gray-50 text-xs uppercase font-mono tracking-widest text-gray-500 px-4">
                Intelligence Search
              </div>
              <div className="max-h-[400px] overflow-y-auto">
                {isSearching ? (
                  <div className="p-8 flex justify-center">
                    <Loader2 className="w-6 h-6 text-teal-700 animate-spin" />
                  </div>
                ) : (
                  results.map((r, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        router.push(`/dashboard/clients/${r.clientId}`);
                        setQuery("");
                        setDropdownOpen(false);
                      }}
                      className="w-full text-left p-4 hover:bg-gray-50 transition-colors flex flex-col gap-1 border-b last:border-0 cursor-pointer focus:outline-none focus:bg-gray-50"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-sm text-gray-800">{r.clientName}</span>
                        <span className="text-xs text-teal-700 font-mono">
                          {(r.relevance * 100).toFixed(0)}% match
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-1 italic">{r.snippet}</p>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/dashboard/clients/new">
            <button className="h-10 px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors flex items-center gap-2 cursor-pointer">
              <Plus className="w-4 h-4" />
              Add Client
            </button>
          </Link>

          <div className="h-8 w-[1px] bg-gray-200 hidden sm:block" />

          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors px-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500 rounded"
            aria-label="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}
