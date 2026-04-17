"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/dashboard/Navbar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

export default function NewClientPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target as HTMLFormElement);
    const payload = {
      name: formData.get("name"),
      projectType: formData.get("type"),
      email: formData.get("email"),
      notes: formData.get("notes"),
    };

    try {
      const res = await fetch("/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push("/dashboard");
        router.refresh();
      } else {
        const error = await res.json();
        alert(error.error || "Failed to create client");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-6 py-12 max-w-2xl">
        <Link href="/dashboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <header className="space-y-4 mb-12">
          <Badge pulse={false} className="bg-transparent border-border p-0"> Onboarding Flow </Badge>
          <h1 className="text-4xl md:text-5xl font-display">New Client</h1>
          <p className="text-muted-foreground">Start indexing intelligence for a new relationship.</p>
        </header>

        <form onSubmit={handleSubmit} className="bg-card border rounded-2xl p-8 shadow-xl space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground" htmlFor="name">
                Client / Company Name
              </label>
              <input 
                id="name"
                name="name"
                required
                placeholder="e.g. Acme Studio"
                className="w-full h-12 px-4 rounded-xl border bg-muted/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground" htmlFor="type">
                  Project Type
                </label>
                <input 
                  id="type"
                  name="type"
                  placeholder="e.g. Brand Identity"
                  className="w-full h-12 px-4 rounded-xl border bg-muted/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground" htmlFor="email">
                  Client Email
                </label>
                <input 
                  id="email"
                  name="email"
                  type="email"
                  placeholder="hello@acme.com"
                  className="w-full h-12 px-4 rounded-xl border bg-muted/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground" htmlFor="notes">
                Initial Briefing
              </label>
              <textarea 
                id="notes"
                name="notes"
                placeholder="Key goals, context, or immediate needs..."
                className="w-full min-h-[120px] p-4 rounded-xl border bg-muted/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none text-sm"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" size="lg" className="flex-1" disabled={loading}>
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Create Client Brain"}
            </Button>
            <Link href="/dashboard" className="flex-1">
              <Button type="button" variant="secondary" size="lg" className="w-full">
                Cancel
              </Button>
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
