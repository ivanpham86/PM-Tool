import React from 'react';
import { Sparkles } from 'lucide-react';

export const StatusBar: React.FC = () => {
  return (
    <footer className="h-6 bg-bg-base border-t border-border-subtle px-4 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 grayscale opacity-60">
          <Sparkles size={10} className="text-accent-purple" />
          <span className="text-[10px] font-mono text-text-tertiary">Qwen3.5 9B · 8.3GB</span>
        </div>
        <span className="text-border-subtle">|</span>
        <span className="text-[10px] font-mono text-text-tertiary opacity-60">1,247 docs</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <div className="w-1 h-1 rounded-full bg-accent-teal" />
          <span className="text-[10px] font-medium text-accent-teal uppercase tracking-tighter">Synced</span>
        </div>
        <span className="text-border-subtle">|</span>
        <span className="text-[10px] font-mono text-text-tertiary opacity-40">⌘K Search</span>
        <span className="text-border-subtle">|</span>
        <span className="text-[10px] font-mono text-text-tertiary opacity-40">v0.5.0</span>
      </div>
    </footer>
  );
};
