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
    <div className="relative group bg-amber-50 border border-amber-200 rounded-2xl p-6 shadow-sm overflow-hidden transition-all hover:shadow-md">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/20 rounded-bl-full pointer-events-none" />
      
      <div className="flex gap-4 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
          <ShieldAlert className="w-5 h-5 text-amber-600" />
        </div>
        
        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-amber-900 tracking-tight uppercase font-mono tracking-widest text-[10px]">Intelligence Conflict Detected</h4>
            <button 
              onClick={() => { setVisible(false); onDismiss?.(); }}
              className="text-amber-400 hover:text-amber-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-amber-800 leading-relaxed font-medium">
            {message}
          </p>
        </div>
      </div>

      <div className="mt-4 flex gap-3 relative z-10">
        <button className="text-xs font-semibold text-amber-600 hover:text-amber-800 transition-colors underline decoration-2 underline-offset-4">
          Resolve Discrepancy
        </button>
        <button className="text-xs font-semibold text-amber-600/60 hover:text-amber-800 transition-colors">
          Ignore
        </button>
      </div>
    </div>
  );
}
