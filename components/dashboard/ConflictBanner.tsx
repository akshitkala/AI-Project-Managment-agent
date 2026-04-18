"use client";

import { ShieldAlert, X } from "lucide-react";
import { useState } from "react";

interface ConflictProps {
  message: string;
  onDismiss?: () => void;
}

export function ConflictBanner({ message, onDismiss }: ConflictProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-amber-50 border-l-4 border-amber-400 rounded-xl p-5 flex gap-4">
      <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
        <ShieldAlert className="w-4 h-4 text-amber-600" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-xs font-medium text-amber-900 uppercase tracking-widest font-mono">
            Intelligence Conflict Detected
          </h4>
          <button
            onClick={() => { setVisible(false); onDismiss?.(); }}
            className="text-amber-400 hover:text-amber-600 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400 rounded shrink-0"
            aria-label="Dismiss conflict banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-amber-800 leading-relaxed mt-1">{message}</p>
      </div>
    </div>
  );
}
