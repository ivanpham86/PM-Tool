import React from 'react';
import { BookText, PenLine, Mic2, FolderOpen, ChevronRight, Plus } from 'lucide-react';
import { View } from '../types';

interface ProjectSidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  workspaceName: string;
  onNewChat?: () => void;
}

export const ProjectSidebar: React.FC<ProjectSidebarProps> = ({ 
  currentView, 
  onViewChange, 
  workspaceName,
  onNewChat
}) => {
  const items = [
    { id: 'notebook', icon: BookText, label: 'Notebook' },
    { id: 'writing', icon: PenLine, label: 'Writing Editor' },
    { id: 'audio', icon: Mic2, label: 'Audio Analysis' },
    { id: 'import', icon: FolderOpen, label: 'Import' },
  ];

  return (
    <aside className="w-[180px] bg-[#0A0C10]/50 border-r border-white/5 flex flex-col py-6 shrink-0">
      <div className="px-5 mb-8">
        <div className="text-[10px] font-black text-text-tertiary uppercase tracking-[0.2em] opacity-40 mb-2">Workspace</div>
        <div className="text-sm font-bold text-text-primary truncate mb-6">{workspaceName}</div>
      </div>

      <nav className="flex-1 space-y-1 px-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
              currentView === item.id 
                ? 'bg-accent-blue/10 text-accent-blue' 
                : 'text-text-tertiary hover:text-text-primary hover:bg-white/5'
            }`}
          >
            <item.icon size={18} strokeWidth={1.5} className={currentView === item.id ? 'text-accent-blue' : 'opacity-60'} />
            <span className="text-[13px] font-medium flex-1 text-left">{item.label}</span>
            {currentView === item.id && <ChevronRight size={14} className="opacity-40" />}
          </button>
        ))}
      </nav>

      <div className="mt-auto px-4 pb-4">
        <div className="bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 p-4 rounded-2xl border border-white/5 relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer">
          <div className="text-[10px] font-bold text-accent-purple uppercase tracking-widest mb-1">AI Ready</div>
          <div className="text-[11px] text-text-secondary leading-tight opacity-80">Qwen is analyzing 1,200 docs in realtime.</div>
        </div>
      </div>
    </aside>
  );
};
