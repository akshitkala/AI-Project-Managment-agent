"use client";

/**
 * Renders structured agent output with visual hierarchy.
 * Handles: section dividers, numbered steps, arrow bullets, labeled fields, health bars, plain lines.
 */
export function AgentResponse({ text }: { text: string }) {
  // Strip any residual <think> tags before rendering
  const clean = text.replace(/<\/?think>/gi, "").trim();
  const lines = clean.split("\n").filter(Boolean);

  return (
    <div className="flex flex-col gap-1.5 text-sm text-foreground">
      {lines.map((line, i) => {
        // ── QUESTION 1 ────────────────────── section divider
        if (line.startsWith("──") || line.startsWith("--")) {
          return (
            <div key={i} className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest pt-3 pb-1 border-t border-border">
              {line.replace(/──/g, "").replace(/--/g, "").trim()}
            </div>
          );
        }

        // ━━━━━ thick divider lines
        if (/^━+$/.test(line.trim())) {
          return <hr key={i} className="border-border my-1" />;
        }

        // 1. 2. 3. numbered steps
        if (/^\d+\./.test(line)) {
          const num = line.match(/^\d+/)![0];
          const content = line.replace(/^\d+\./, "").trim();
          return (
            <div key={i} className="flex gap-3 items-start">
              <span className="min-w-[20px] font-semibold text-accent">{num}.</span>
              <span>{content}</span>
            </div>
          );
        }

        // → arrow bullets
        if (line.startsWith("→")) {
          return (
            <div key={i} className="flex gap-2 items-start pl-2">
              <span className="text-accent mt-0.5 shrink-0">→</span>
              <span>{line.replace("→", "").trim()}</span>
            </div>
          );
        }

        // - dash bullets
        if (line.startsWith("- ")) {
          return (
            <div key={i} className="flex gap-2 items-start pl-2">
              <span className="text-muted-foreground mt-0.5 shrink-0">–</span>
              <span>{line.replace(/^-\s/, "").trim()}</span>
            </div>
          );
        }

        // HEALTH score line
        if (line.startsWith("HEALTH")) {
          return (
            <div key={i} className="flex gap-3 items-center py-1">
              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide min-w-[120px]">
                Health
              </span>
              <span className="font-mono text-accent font-semibold">
                {line.replace("HEALTH", "").trim()}
              </span>
            </div>
          );
        }

        // LABELED FIELD   value  (e.g. "CLIENT         Akshit Sharma")
        if (/^[A-Z][A-Z\s]{3,}\s{2,}/.test(line)) {
          const match = line.match(/^([A-Z][A-Z\s]+?)\s{2,}(.+)$/);
          if (match) {
            return (
              <div key={i} className="flex gap-3 items-baseline py-0.5">
                <span className="min-w-[120px] text-[10px] font-semibold text-muted-foreground uppercase tracking-wide shrink-0">
                  {match[1].trim()}
                </span>
                <span className="text-foreground font-medium">{match[2].trim()}</span>
              </div>
            );
          }
        }

        // LABEL: value  (colon-separated labels like "CONFLICT STATUS: Detected")
        if (/^[A-Z][A-Z\s]+:/.test(line)) {
          const colonIdx = line.indexOf(":");
          const label = line.slice(0, colonIdx).trim();
          const value = line.slice(colonIdx + 1).trim();
          return (
            <div key={i} className="flex gap-3 items-baseline py-0.5">
              <span className="min-w-[120px] text-[10px] font-semibold text-muted-foreground uppercase tracking-wide shrink-0">
                {label}
              </span>
              {value && <span className="text-foreground font-medium">{value}</span>}
            </div>
          );
        }

        // Default plain line
        return (
          <p key={i} className="text-foreground leading-relaxed">
            {line}
          </p>
        );
      })}
    </div>
  );
}
