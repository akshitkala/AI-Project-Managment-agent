import { Navbar } from "@/components/dashboard/Navbar";
import { ClientCard } from "@/components/dashboard/ClientCard";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

import { getClients } from "@/lib/clients";

export default async function Dashboard() {
  const clients = await getClients();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-12 max-w-7xl">
        <header className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-4">
            <Badge pulse={false} className="bg-transparent border-border p-0">
              Your Intelligence Layer
            </Badge>
            <h1 className="text-4xl md:text-5xl font-display">Your Clients</h1>
          </div>
          <div className="text-muted-foreground text-sm font-mono uppercase tracking-widest">
            {clients.length} Active Accounts
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {clients.map((client: any) => (
            <ClientCard 
              key={client.id} 
              id={client.id}
              name={client.name}
              company={client.company}
              projectType={client.project_type}
              healthScore={80} // Placeholder until scorer is wired to dashboard grid
              healthBand="green"
              lastContact="Recently"
            />
          ))}
          
          {clients.length === 0 && (
            <div className="col-span-full py-20 bg-card border-2 border-dashed rounded-3xl flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-accent/5 flex items-center justify-center text-accent/50 text-3xl">
                ✦
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">No clients indexed yet</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">Start by adding a client or seeds your workspace with example intelligence.</p>
              </div>
              <div className="flex gap-4">
                <Link href="/dashboard/clients/new">
                  <button className="h-11 px-6 rounded-xl bg-accent text-white font-medium shadow-accent">
                    Add First Client
                  </button>
                </Link>
                <SeedButton />
              </div>
            </div>
          )}

          {clients.length > 0 && (
            <Link href="/dashboard/clients/new" className="h-[220px] rounded-2xl border-2 border-dashed border-border hover:border-accent/40 hover:bg-accent/[0.02] transition-all flex flex-col items-center justify-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center group-hover:scale-110 group-hover:bg-accent/10 transition-all">
                <span className="text-2xl text-muted-foreground group-hover:text-accent">+</span>
              </div>
              <span className="text-muted-foreground font-medium group-hover:text-accent">Add New Client</span>
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}

// Inline Client Component for the Seed button
import { SeedButton } from "@/components/dashboard/SeedButton";
