import { cn } from "@/lib/utils";

interface HealthBadgeProps {
  score: number;
  band: "green" | "amber" | "red";
  className?: string;
}

export function HealthBadge({ score, band, className }: HealthBadgeProps) {
  const styles = {
    green: "bg-[#DEF7EC] text-[#057A55] border-[#DEF7EC]",
    amber: "bg-[#FEF3C7] text-[#92400E] border-[#FEF3C7]",
    red: "bg-[#FDE8E8] text-[#9B1C1C] border-[#FDE8E8]",
  };

  return (
    <div className={cn(
      "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border",
      styles[band],
      className
    )}>
      <span className={cn(
        "h-1.5 w-1.5 rounded-full",
        band === "green" ? "bg-[#057A55]" : band === "amber" ? "bg-[#92400E]" : "bg-[#9B1C1C]"
      )} />
      {score}
    </div>
  );
}
