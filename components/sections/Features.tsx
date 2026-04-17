import { Badge } from "@/components/ui/Badge";
import { Brain, Zap, Activity } from "lucide-react";

export function Features() {
  const features = [
    {
      title: "AI Chat Memory",
      desc: "Ask anything. Get answers from your own interaction history with instant recall.",
      icon: <Brain className="w-6 h-6 text-white" />,
    },
    {
      title: "Smart Logging",
      desc: "One raw note. Fully structured. Extractions for preferences, topics, and deadlines.",
      icon: <Zap className="w-6 h-6 text-white" />,
    },
    {
      title: "Client Health Scores",
      desc: "Stay ahead of relationships with automated health scoring based on interaction data.",
      icon: <Activity className="w-6 h-6 text-white" />,
    },
  ];

  return (
    <section className="py-28 lg:py-44 container mx-auto px-6 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
        <div className="space-y-6 max-w-2xl">
          <Badge>Powerful Features</Badge>
          <h2 className="text-4xl md:text-[3.25rem] font-display leading-tight">
            Stop guessing. <br />
            <span className="gradient-text">Start knowing.</span>
          </h2>
        </div>
        <p className="text-muted-foreground text-lg max-w-sm">
          Everything you need to maintain perfect client intelligence without the manual overhead.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, i) => (
          <div key={i} className="group p-10 rounded-2xl border bg-card shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
            {/* Hover Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center mb-8 shadow-accent group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
