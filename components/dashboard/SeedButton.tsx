"use client";

import { useState } from "react";
import { Loader2, Plus, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export function SeedButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleSeed = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/seed", { method: "POST" });
      if (res.ok) {
        router.refresh();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        onClick={handleSeed}
        disabled={loading}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-teal-700 text-teal-700 text-sm font-medium bg-white hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Plus className="w-4 h-4" />
        )}
        Seed Intelligence
      </button>
      {error && (
        <span className="flex items-center gap-1 text-xs text-red-800">
          <AlertCircle className="w-3 h-3" />
          Seed failed. Try again.
        </span>
      )}
    </div>
  );
}
