import { Badge } from "@/components/ui/Badge";
import { HealthBadge } from "@/components/ui/HealthBadge";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

interface ClientCardProps {
  id: string;
  name: string;
  company?: string;
  projectType?: string;
  healthScore: number;
  healthBand: "green" | "amber" | "red";
  lastContact?: string;
}

export function ClientCard({ 
  id, 
  name, 
  company, 
  projectType, 
  healthScore, 
  healthBand, 
  lastContact 
}: ClientCardProps) {
  return (
    <div className="group relative bg-card border rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-1">
          <h3 className="text-xl font-semibold tracking-tight">{name}</h3>
          {company && <p className="text-sm text-muted-foreground">{company}</p>}
        </div>
        <HealthBadge score={healthScore} band={healthBand} />
      </div>

      <div className="flex items-center gap-2 mb-8">
        {projectType && (
          <Badge pulse={false} className="bg-accent/5 border-accent/10 px-3 py-1 text-[10px]">
            {projectType}
          </Badge>
        )}
        <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-mono">
          Last: {lastContact || "Never"}
        </span>
      </div>

      <Link href={`/dashboard/clients/${id}`}>
        <Button variant="secondary" className="w-full group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-colors">
          View Intel →
        </Button>
      </Link>
    </div>
  );
}
