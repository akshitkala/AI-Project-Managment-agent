import { cn } from "@/lib/utils";

interface HealthBadgeProps {
  score: number;
  band: "green" | "amber" | "red";
  className?: string;
}

export function HealthBadge({ score, band, className }: HealthBadgeProps) {
  const styles = {
    green: "bg-green-100 text-green-800 border-green-100",
    amber: "bg-amber-100 text-amber-800 border-amber-100",
    red:   "bg-red-100 text-red-800 border-red-100",
  };

  const dotStyles = {
    green: "bg-green-800",
    amber: "bg-amber-800",
    red:   "bg-red-800",
  };

  return (
    <div className={cn(
      "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border",
      styles[band],
      className
    )}>
      <span className={cn("h-1.5 w-1.5 rounded-full", dotStyles[band])} />
      {score}
    </div>
  );
}
