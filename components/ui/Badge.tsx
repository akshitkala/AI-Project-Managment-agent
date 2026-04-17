import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  pulse?: boolean;
}

export function Badge({ children, pulse = true, className, ...props }: BadgeProps) {
  return (
    <div 
      className={cn(
        "inline-flex items-center gap-3 rounded-full border border-accent/30 bg-accent/5 px-5 py-2",
        className
      )}
      {...props}
    >
      {pulse && (
        <span className="h-2 w-2 rounded-full bg-accent animate-pulse-slow" />
      )}
      <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.15em] text-accent">
        {children}
      </span>
    </div>
  );
}
