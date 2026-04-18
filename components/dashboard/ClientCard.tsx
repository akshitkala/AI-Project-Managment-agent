import { Badge } from "@/components/ui/Badge";
import { HealthBadge } from "@/components/ui/HealthBadge";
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
  lastContact,
}: ClientCardProps) {
  return (
    <div className="group relative bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-1 min-w-0 pr-3">
          <h3 className="text-lg font-medium text-gray-800 truncate">{name}</h3>
          {company && (
            <p className="text-xs text-gray-500 truncate">{company}</p>
          )}
        </div>
        <HealthBadge score={healthScore} band={healthBand} />
      </div>

      <div className="flex items-center gap-2 mb-6 flex-wrap">
        {projectType && (
          <Badge pulse={false} className="bg-teal-50 border-teal-100 text-teal-700 px-3 py-1 text-xs">
            {projectType}
          </Badge>
        )}
        <span className="text-xs text-gray-500 font-mono uppercase tracking-wider">
          Last: {lastContact ?? "Never"}
        </span>
      </div>

      <Link
        href={`/dashboard/clients/${id}`}
        className="block w-full text-center px-4 py-2 rounded-lg border border-teal-700 text-teal-700 text-sm font-medium bg-white hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors cursor-pointer"
      >
        View Intel →
      </Link>
    </div>
  );
}
