"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/dashboard/Navbar";
import { ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function NewClientPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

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
        const data = await res.json();
        setError(data.error || "Failed to create client. Please try again.");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="container mx-auto px-6 py-12 max-w-2xl">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-teal-700 transition-colors mb-10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <header className="space-y-2 mb-10">
          <h1 className="text-2xl font-semibold text-gray-900">New Client</h1>
          <p className="text-sm text-gray-700">
            Start indexing intelligence for a new relationship.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-6"
        >
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-100 text-red-800 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label
              className="text-xs font-mono uppercase tracking-widest text-gray-500"
              htmlFor="name"
            >
              Client / Company Name *
            </label>
            <input
              id="name"
              name="name"
              required
              placeholder="e.g. Acme Studio"
              className="w-full h-12 px-3 py-2 rounded-md border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-700 transition-all text-sm text-gray-700"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label
                className="text-xs font-mono uppercase tracking-widest text-gray-500"
                htmlFor="type"
              >
                Project Type
              </label>
              <input
                id="type"
                name="type"
                placeholder="e.g. Brand Identity"
                className="w-full h-12 px-3 py-2 rounded-md border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-700 transition-all text-sm text-gray-700"
              />
            </div>
            <div className="space-y-2">
              <label
                className="text-xs font-mono uppercase tracking-widest text-gray-500"
                htmlFor="email"
              >
                Client Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="hello@acme.com"
                className="w-full h-12 px-3 py-2 rounded-md border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-700 transition-all text-sm text-gray-700"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              className="text-xs font-mono uppercase tracking-widest text-gray-500"
              htmlFor="notes"
            >
              Initial Briefing
            </label>
            <textarea
              id="notes"
              name="notes"
              placeholder="Key goals, context, or immediate needs..."
              className="w-full min-h-[120px] px-3 py-2 rounded-md border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-700 transition-all resize-none text-sm text-gray-700"
            />
          </div>

          <div className="flex gap-4 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Create Client Brain"}
            </button>
            <Link href="/dashboard" className="flex-1">
              <button
                type="button"
                className="w-full h-12 px-4 py-2 rounded-lg border border-teal-700 text-teal-700 text-sm font-medium bg-white hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
