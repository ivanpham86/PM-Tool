import React, { useState } from 'react';
import { Source, Ticket } from '../types';
import { Check, ChevronRight, ChevronDown, Plus, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SourcesPanelProps {
  sources: Source[];
  activeSourceId: string | null;
  onToggle: (id: string) => void;
  onSelect: (id: string) => void;
  onViewChange: (view: 'import') => void;
}

export const SourcesPanel: React.FC<SourcesPanelProps> = ({ 
  sources, 
  activeSourceId, 
  onToggle, 
  onSelect,
  onViewChange
}) => {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    jira: true, confluence: true, pdf: true, audio: true
  });
  const [expandedSourceId, setExpandedSourceId] = useState<string | null>(null);
  const [ticketSearch, setTicketSearch] = useState('');
  const [ticketFilter, setTicketFilter] = useState<'all' | 'open' | 'in_progress' | 'done'>('all');

  const groups = [
    { id: 'jira', label: 'JIRA', type: 'jira', color: 'var(--color-source-jira)' },
    { id: 'confluence', label: 'CONFLUENCE', type: 'confluence', color: 'var(--color-source-confluence)' },
    { id: 'pdf', label: 'PDF / DOCS', type: 'pdf', color: 'var(--color-source-pdf)' },
    { id: 'audio', label: 'RECORDINGS', type: 'audio', color: 'var(--color-source-audio)' }
  ];

  const toggleGroup = (id: string) => {
    setExpandedGroups(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllInGroup = (e: React.MouseEvent, type: string) => {
    e.stopPropagation();
    const groupSources = sources.filter(s => s.type === type);
    const allActive = groupSources.every(s => s.isActive);
    groupSources.forEach(s => {
      if (allActive || !s.isActive) onToggle(s.id);
    });
  };

  const totalChunks = sources.reduce((acc, s) => acc + (s.isActive ? s.chunks : 0), 0);
  const maxChunks = sources.reduce((acc, s) => acc + s.chunks, 0);

  return (
    <aside className="w-[200px] bg-bg-surface border-r border-border-subtle flex flex-col overflow-hidden shrink-0 font-sans">
      {/* Header */}
      <div className="p-3 pb-2 flex flex-col gap-2 border-b border-border-subtle">
         <div className="flex items-center justify-between">
           <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-text-tertiary">SOURCES</span>
           <button 
             onClick={() => onViewChange('import-notebook')}
             className="text-[11px] font-bold text-accent-blue hover:text-white transition-colors"
           >
             + ADD
           </button>
         </div>
         <div className="space-y-1.5">
           <div className="w-full h-1 bg-border-subtle rounded-full overflow-hidden">
             <div 
               className="h-full bg-accent-teal transition-all duration-500" 
               style={{ width: `${(totalChunks / (maxChunks || 1)) * 100}%` }}
             />
           </div>
           <div className="text-[10px] text-text-tertiary font-mono tracking-tighter">
             {totalChunks.toLocaleString()} / {maxChunks.toLocaleString()} chunks bật
           </div>
         </div>
      </div>

      {/* Source Groups */}
      <div className="flex-1 overflow-y-auto scrollbar-hide py-2">
        {groups.map(group => {
          const groupSources = sources.filter(s => s.type === group.type);
          if (groupSources.length === 0) return null;
          const isExpanded = expandedGroups[group.id];
          const activeInGroup = groupSources.filter(s => s.isActive).length;

          return (
            <div key={group.id} className="mb-2">
              <div 
                className="px-2 py-1 flex items-center justify-between group cursor-pointer hover:bg-bg-hover rounded-sm mx-1"
                onClick={() => toggleGroup(group.id)}
              >
                <div className="flex items-center gap-1">
                  <ChevronDown size={10} className={`text-text-tertiary transition-transform ${!isExpanded ? '-rotate-90' : ''}`} />
                  <span className="text-[9px] font-bold tracking-wider text-text-tertiary uppercase">{group.label} ({groupSources.length})</span>
                </div>
                <button 
                  onClick={(e) => toggleAllInGroup(e, group.type)}
                  className="text-[9px] text-accent-blue font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase"
                >
                  {activeInGroup === groupSources.length ? 'tất cả ✓' : `${activeInGroup}/${groupSources.length}`}
                </button>
              </div>

              {isExpanded && (
                <div className="mt-0.5 px-1">
                  {groupSources.map(source => (
                    <div key={source.id} className="group/item">
                      <div 
                        className={`h-7 px-1.5 rounded flex items-center gap-2 cursor-pointer transition-colors hover:bg-bg-hover relative overflow-hidden ${
                          activeSourceId === source.id ? 'bg-bg-selected' : ''
                        } ${!source.isActive ? 'opacity-45' : ''}`}
                        onClick={() => onSelect(source.id)}
                      >
                        <div 
                          onClick={(e) => { e.stopPropagation(); onToggle(source.id); }}
                          className={`w-3 h-3 rounded-[2px] border flex items-center justify-center transition-all ${
                            source.isActive 
                              ? 'bg-accent-blue border-accent-blue' 
                              : 'border-border-default bg-transparent'
                          }`}
                        >
                          {source.isActive && <Check size={8} className="text-white" strokeWidth={3} />}
                        </div>
                        <div 
                          className="w-1.5 h-1.5 rounded-full shrink-0" 
                          style={{ backgroundColor: group.color }} 
                        />
                        <span className={`text-[11px] flex-1 truncate transition-all ${
                          source.isActive ? 'text-text-secondary' : 'text-text-tertiary shadow-sm'
                        }`}>
                          {source.name}
                        </span>
                        
                        <div className="flex items-center gap-1 invisible group-hover/item:visible">
                          {source.duration && (
                             <span className="text-[9px] text-text-tertiary font-mono">{source.duration}</span>
                          )}
                          {source.type === 'jira' && (
                            <ChevronRight size={10} className="text-text-muted" />
                          )}
                        </div>

                        {!source.duration && source.daysAgo > 7 && (
                           <div className="w-1.5 h-1.5 rounded-full bg-accent-amber animate-pulse shrink-0" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="flex flex-col bg-bg-surface border-t border-border-subtle">
        <button 
          onClick={() => onViewChange('import-notebook')}
          className="p-3 h-10 flex items-center justify-between group hover:bg-bg-hover transition-colors"
        >
          <span className="text-[11px] text-accent-blue font-bold">Quản lý sources →</span>
        </button>
        
        {/* Storage footer (Section 6) */}
        <div className="p-3 pt-0 pb-4 space-y-2">
           <div className="flex items-center justify-between text-[10px] text-text-tertiary">
              <span className="font-bold">STORAGE</span>
              <span className="font-mono text-text-muted">1.2 GB / 2 GB</span>
           </div>
           <div className="w-full h-1 bg-border-subtle rounded-full overflow-hidden">
             <div className="h-full bg-accent-teal" style={{ width: '60%' }} />
           </div>
        </div>
      </div>
    </aside>
  );
};
