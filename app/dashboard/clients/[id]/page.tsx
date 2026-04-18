import { notFound } from "next/navigation";
import { getClientById } from "@/lib/clients";
import { getInteractions } from "@/lib/interactions";
import { calculateHealthScore } from "@/lib/scorer";
import { Navbar } from "@/components/dashboard/Navbar";
import { BriefingPanel } from "@/components/dashboard/BriefingPanel";
import { LogInput } from "@/components/dashboard/LogInput";
import { InteractionTimeline } from "@/components/dashboard/InteractionTimeline";
import { ChatPanel } from "@/components/dashboard/ChatPanel";
import { HealthBadge } from "@/components/ui/HealthBadge";
import { ConflictBanner } from "@/components/dashboard/ConflictBanner";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function ClientDetailPage({
  params,
}: {
  params: { id: string };
}) {
  let client;
  try {
    client = await getClientById(params.id);
  } catch {
    notFound();
  }

  if (!client) notFound();

  const interactions = await getInteractions(params.id);
  const health = calculateHealthScore(interactions);

  const hasConflict =
    interactions.some((i) => i.raw_note.toLowerCase().includes("light mode")) &&
    interactions.some((i) => i.raw_note.toLowerCase().includes("dark mode"));

  const topics = interactions
    .map((i) => i.topic)
    .filter((t): t is string => Boolean(t))
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="container mx-auto px-6 py-12 max-w-7xl">
        {/* Back nav */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-teal-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>

        {/* Page Header */}
        <header className="flex flex-col md:flex-row justify-between items-start gap-4 mb-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-semibold text-gray-900 md:text-4xl font-display">
                {client.name}
              </h1>
              <HealthBadge score={health.score} band={health.band} />
            </div>
            <div className="flex flex-wrap gap-2">
              {client.project_type && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal-50 border border-teal-100 text-teal-700">
                  {client.project_type}
                </span>
              )}
              {client.company && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 border border-gray-200 text-gray-500">
                  {client.company}
                </span>
              )}
            </div>
          </div>
        </header>

        {/* Main Grid: 60/40 Split */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
          {/* Left Column */}
          <div className="space-y-8">
            {hasConflict && (
              <ConflictBanner message="Detected contradictory UI preferences: Previous logs mentioned 'Light Mode preferred', but the latest interaction specifies 'Wants Dark Mode dashboard'." />
            )}

            <BriefingPanel
              topics={topics}
              sentiment={health.breakdown.sentiment / 100}
              openItems={interactions.filter((i) => i.status === "open").length}
            />

            <div className="space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-gray-500">
                Log New Interaction
              </h3>
              <LogInput clientId={params.id} />
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-gray-500">
                Interaction Timeline
              </h3>
              <InteractionTimeline interactions={interactions} />
            </div>
          </div>

          {/* Right Column: Sticky Chat */}
          <aside className="lg:sticky lg:top-28">
            <ChatPanel clientId={params.id} clientName={client.name} />
          </aside>
        </div>
      </main>
    </div>
  );
}
