"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Loader2, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export function SeedButton() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSeed = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/seed", { method: "POST" });
      if (res.ok) {
        router.refresh();
      }
    } catch (error) {
      console.error("Seed failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button 
      variant="secondary" 
      onClick={handleSeed} 
      disabled={loading}
      className="gap-2"
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
      Seed Intelligence
    </Button>
  );
}
