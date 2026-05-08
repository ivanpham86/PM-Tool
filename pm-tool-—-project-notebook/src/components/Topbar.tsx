import React from 'react';
import { Home, X, Plus } from 'lucide-react';
import { Workspace, View } from '../types';

interface TopbarProps {
  activeWorkspace: Workspace | null;
  currentView: View;
  openWorkspaces: Workspace[];
  onSwitch: (ws: Workspace | null) => void;
  onClose: (id: string) => void;
}

export const Topbar: React.FC<TopbarProps> = ({ 
  activeWorkspace, 
  currentView, 
  openWorkspaces,
  onSwitch,
  onClose
}) => {
  const getColorHex = (colorId: string) => {
    switch (colorId) {
      case 'indigo': return '#3B82F6';
      case 'teal': return '#2DD4BF';
      case 'red': return '#F87171';
      case 'amber': return '#FBBF24';
      case 'green': return '#10B981';
      case 'pink': return '#EC4899';
      default: return '#3B82F6';
    }
  };

  return (
    <header className="h-[44px] bg-bg-base border-b border-border-subtle flex items-center shrink-0 overflow-hidden">
      <div className="flex items-center h-full flex-1">
        {/* Home Tab */}
        <button 
          onClick={() => onSwitch(null)}
          className={`h-full px-4 flex items-center gap-2 border-r border-border-subtle hover:bg-white/5 transition-colors relative min-w-[60px] justify-center ${currentView === 'home' ? 'bg-bg-surface' : 'text-text-tertiary'}`}
        >
          <Home size={16} className={currentView === 'home' ? 'text-accent-blue' : ''} />
          {currentView === 'home' && (
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-blue" />
          )}
        </button>

        {/* Workspace Tabs */}
        <div className="flex h-full overflow-x-auto scrollbar-hide flex-1">
          {openWorkspaces.map(ws => (
            <div 
              key={ws.id}
              className={`group h-full min-w-[140px] max-w-[200px] flex items-center px-3 border-r border-border-subtle cursor-pointer transition-colors relative gap-2 ${activeWorkspace?.id === ws.id ? 'bg-bg-surface' : 'text-text-tertiary hover:bg-white/5'}`}
              onClick={() => onSwitch(ws)}
            >
              <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: getColorHex(ws.color) }} />
              <span className="text-[12px] font-medium truncate flex-1">{ws.name}</span>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onClose(ws.id);
                }}
                className="p-1 rounded hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={10} />
              </button>
              {activeWorkspace?.id === ws.id && (
                <div className="absolute bottom-0 left-0 w-full h-[2px]" style={{ backgroundColor: getColorHex(ws.color) }} />
              )}
            </div>
          ))}
          
          <button 
            onClick={() => onSwitch(null)}
            className="h-full px-3 text-text-tertiary hover:text-text-primary hover:bg-white/5 transition-all flex items-center"
            title="Create new project"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      <div className="px-4 flex items-center gap-4 text-[11px] font-medium text-text-tertiary border-l border-border-subtle h-full">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-teal animate-pulse" />
          <span>AI Synced</span>
        </div>
      </div>
    </header>
  );
};
