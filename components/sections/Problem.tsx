import { Badge } from "@/components/ui/Badge";

export function Problem() {
  const stats = [
    { label: "Prep time", value: "23 min", desc: "Average time wasted pre-call." },
    { label: "Memory lost", value: "67%", desc: "Of client details forgotten." },
    { label: "Efficiency", value: "3×", desc: "Faster response times." },
  ];

  return (
    <section className="bg-foreground text-background py-28 relative overflow-hidden">
      {/* Dot pattern background */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      {/* Subtle Glow */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center space-y-8 mb-20">
          <Badge className="border-white/20 bg-white/5 text-white">
            <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
            The Problem
          </Badge>
          <h2 className="text-4xl md:text-[3.25rem] font-display leading-tight max-w-2xl mx-auto">
            Client data is scattered. <br />
            <span className="gradient-text">Your brain shouldn't be.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-4 text-center">
              <div className="text-5xl md:text-6xl font-display gradient-text">
                {stat.value}
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-lg">{stat.label}</p>
                <p className="text-muted-foreground/50">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
