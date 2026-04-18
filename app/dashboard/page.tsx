import { Navbar } from "@/components/dashboard/Navbar";
import { ClientCard } from "@/components/dashboard/ClientCard";
import { SeedButton } from "@/components/dashboard/SeedButton";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

import { getClients } from "@/lib/clients";
import { getInteractions } from "@/lib/interactions";
import { calculateHealthScore } from "@/lib/scorer";

export default async function Dashboard() {
  const clients = await getClients();

  // Compute real health scores for each client
  const clientsWithHealth = await Promise.all(
    clients.map(async (client: any) => {
      const interactions = await getInteractions(client.id);
      const health = calculateHealthScore(interactions);
      const lastInteraction = interactions[0]?.created_at;
      return { ...client, health, lastInteraction };
    })
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="container mx-auto px-6 py-12 max-w-7xl">
        <header className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-4">
            <Badge pulse={false} className="bg-transparent border-gray-200 p-0">
              Your Intelligence Layer
            </Badge>
            <h1 className="text-2xl font-semibold text-gray-900 md:text-5xl font-display">
              Your Clients
            </h1>
          </div>
          <div className="text-xs text-gray-500 font-mono uppercase tracking-widest">
            {clientsWithHealth.length} Active Account{clientsWithHealth.length !== 1 ? "s" : ""}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clientsWithHealth.map((client: any) => (
            <ClientCard
              key={client.id}
              id={client.id}
              name={client.name}
              company={client.company}
              projectType={client.project_type}
              healthScore={client.health.score}
              healthBand={client.health.band}
              lastContact={
                client.lastInteraction
                  ? new Date(client.lastInteraction).toLocaleDateString()
                  : undefined
              }
            />
          ))}

          {clientsWithHealth.length === 0 && (
            <div className="col-span-full py-20 bg-white border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-center gap-6">
              <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center text-teal-700 text-3xl">
                ✦
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-medium text-gray-800">No clients indexed yet</h3>
                <p className="text-sm text-gray-700 max-w-xs mx-auto">
                  Start by adding a client or seed your workspace with example intelligence.
                </p>
              </div>
              <div className="flex gap-4 flex-wrap justify-center">
                <Link href="/dashboard/clients/new">
                  <button className="h-11 px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors cursor-pointer">
                    Add First Client
                  </button>
                </Link>
                <SeedButton />
              </div>
            </div>
          )}

          {clientsWithHealth.length > 0 && (
            <Link
              href="/dashboard/clients/new"
              className="h-[220px] rounded-xl border-2 border-dashed border-gray-200 hover:border-teal-700/40 hover:bg-teal-50/30 transition-all flex flex-col items-center justify-center gap-4 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-teal-50 transition-all">
                <span className="text-2xl text-gray-500 group-hover:text-teal-700">+</span>
              </div>
              <span className="text-sm text-gray-700 font-medium group-hover:text-teal-700">
                Add New Client
              </span>
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
