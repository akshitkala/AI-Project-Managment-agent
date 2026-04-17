import { getClientById } from "@/lib/clients";
import { getInteractions } from "@/lib/interactions";
import { calculateHealthScore } from "@/lib/scorer";
import { Navbar } from "@/components/dashboard/Navbar";
import { BriefingPanel } from "@/components/dashboard/BriefingPanel";
import { LogInput } from "@/components/dashboard/LogInput";
import { InteractionTimeline } from "@/components/dashboard/InteractionTimeline";
import { ChatPanel } from "@/components/dashboard/ChatPanel";
import { HealthBadge } from "@/components/ui/HealthBadge";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { ArrowLeft, Settings } from "lucide-react";

import { ConflictBanner } from "@/components/dashboard/ConflictBanner";

export default async function ClientDetailPage({ params }: { params: { id: string } }) {
  const client = await getClientById(params.id);
  const interactions = await getInteractions(params.id);
  const health = calculateHealthScore(interactions);

  // Mock conflict detection logic for demo
  const hasConflict = interactions.some(i => i.raw_note.toLowerCase().includes("light mode")) && 
                      interactions.some(i => i.raw_note.toLowerCase().includes("dark mode"));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-6 py-12 max-w-7xl">
        {/* Breadcrumbs & Actions */}
        <div className="flex justify-between items-center mb-8">
          <Link href="/dashboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <button className="p-2 rounded-lg border hover:bg-muted transition-colors">
            <Settings className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Page Header */}
        <header className="flex flex-col md:flex-row justify-between items-start gap-6 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <h1 className="text-4xl md:text-5xl font-display">{client.name}</h1>
              <HealthBadge score={health.score} band={health.band} />
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge pulse={false} className="bg-accent/5 border-accent/10 px-3 py-1 text-[10px]">
                {client.project_type || "No Category"}
              </Badge>
              <Badge pulse={false} className="bg-muted/50 border-border text-muted-foreground px-3 py-1 text-[10px]">
                {client.company || "Personal Client"}
              </Badge>
            </div>
          </div>
        </header>

        {/* Main Grid: 60/40 Split */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
          
          {/* Left Column: Intelligence & Logs */}
          <div className="space-y-12">
            {hasConflict && (
              <ConflictBanner message="Detected contradictory UI preferences: Previous logs mentioned 'Light Mode preferred', but the latest interaction specifies 'Wants Dark Mode dashboard'." />
            )}

            <BriefingPanel 
              topics={interactions.map(i => i.topic).filter(Boolean).slice(0, 5) as string[]} 
              sentiment={health.breakdown.sentiment / 100}
              openItems={interactions.filter(i => i.status === 'open').length}
            />

            <div className="space-y-6">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">Log New Interaction</h3>
              <LogInput clientId={params.id} />
            </div>

            <div className="space-y-6">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">Interaction Timeline</h3>
              <InteractionTimeline interactions={interactions} />
            </div>
          </div>

          {/* Right Column: AI Chat Panel (Sticky) */}
          <aside className="lg:sticky lg:top-32">
            <ChatPanel clientId={params.id} clientName={client.name} />
          </aside>

        </div>
      </main>
    </div>
  );
}
