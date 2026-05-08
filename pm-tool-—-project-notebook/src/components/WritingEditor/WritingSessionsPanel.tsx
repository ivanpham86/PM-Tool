import React, { useState } from 'react';
import { Plus, MoreHorizontal, X, FileText, Trash2, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SourcePickerModal } from './SourcePickerModal';

interface Session {
  id: string;
  title: string;
  active: boolean;
  meta: string;
}

interface Source {
  id: string;
  name: string;
  type: string;
  color: string;
}

interface WritingSessionsPanelProps {
  sessions: Session[];
  activeSessionId?: string;
  onSessionClick: (id: string) => void;
  onNewSession: () => void;
  onDeleteSession: (id: string) => void;
  sources: Source[];
  onRemoveSource: (id: string) => void;
  contextUsage: number;
}

export const WritingSessionsPanel: React.FC<WritingSessionsPanelProps> = ({
  sessions,
  onSessionClick,
  onNewSession,
  onDeleteSession,
  sources,
  onRemoveSource,
  contextUsage
}) => {
  const [showSourcePicker, setShowSourcePicker] = useState(false);
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);

  const getContextColor = (usage: number) => {
    if (usage < 70) return '#2DD4BF';
    if (usage < 90) return '#FBBF24';
    return '#F87171';
  };

  return (
    <aside className="w-[180px] bg-bg-surface border-right border-border-subtle flex flex-col shrink-0 overflow-hidden">
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Sessions Header */}
        <div className="flex items-center justify-between px-3 pt-3 pb-1.5">
          <span className="text-[10px] font-black text-text-tertiary uppercase tracking-[0.2em] opacity-40">Sessions</span>
          <button 
            onClick={onNewSession}
            className="p-1 text-text-tertiary hover:text-text-primary hover:bg-white/5 rounded transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto px-1 space-y-1">
          {sessions.map(session => (
            <div key={session.id} className="relative group">
              <button
                onClick={() => onSessionClick(session.id)}
                className={`w-full text-left px-3 py-2.5 rounded-md transition-all relative ${
                  session.active 
                    ? 'bg-bg-selected border-l-[2px] border-accent-purple' 
                    : 'hover:bg-bg-hover border-l-[2px] border-transparent'
                }`}
              >
                <div className="flex items-start gap-2">
                  <span className={`mt-0.5 ${session.active ? 'text-accent-purple' : 'text-text-tertiary opacity-40'}`}>
                    {session.active ? '✦' : ''}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className={`text-[12px] truncate ${session.active ? 'text-text-primary font-bold' : 'text-text-secondary'}`}>
                      {session.title}
                    </div>
                    <div className="text-[10px] text-text-tertiary mt-0.5 font-medium opacity-60">
                      {session.meta}
                    </div>
                  </div>
                </div>
              </button>
              
              <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <SessionContextMenu 
                  onDelete={() => onDeleteSession(session.id)}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Sources Section */}
        <div className="border-t border-border-subtle flex flex-col shrink-0">
          <div className="flex items-center justify-between px-3 pt-3 pb-2">
            <span className="text-[10px] font-black text-text-tertiary uppercase tracking-[0.2em] opacity-40">Sources trong session</span>
            <button 
              onClick={() => setShowSourcePicker(true)}
              className="text-[10px] font-bold text-accent-blue hover:underline"
            >
              + Thêm
            </button>
          </div>

          <div className="px-2 space-y-1 mb-4">
            <AnimatePresence initial={false}>
              {sources.map(source => (
                <motion.div 
                  key={source.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="group flex items-center justify-between h-[28px] px-2 rounded hover:bg-white/5 transition-colors cursor-default"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                     {source.type === 'image' ? (
                       <span className="text-[12px]">🖼</span>
                     ) : (
                       <div className="w-[5px] h-[5px] rounded-full shrink-0" style={{ backgroundColor: source.color }} />
                     )}
                     <span className="text-[11px] text-text-secondary truncate">{source.name}</span>
                  </div>
                  <button 
                    onClick={() => onRemoveSource(source.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-text-tertiary hover:text-red-400 transition-all"
                  >
                    <X size={10} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="px-3 pb-4">
             <div className="flex items-center justify-between text-[10px] text-text-tertiary mb-1.5 font-medium">
               <span>Context:</span>
               <span>{contextUsage}%</span>
             </div>
             <div className="w-full h-[4px] bg-white/5 rounded-full overflow-hidden">
               <motion.div 
                 className="h-full rounded-full"
                 initial={{ width: 0 }}
                 animate={{ width: `${contextUsage}%` }}
                 style={{ backgroundColor: getContextColor(contextUsage) }}
               />
             </div>
          </div>
        </div>
      </div>

      <SourcePickerModal 
        isOpen={showSourcePicker} 
        onClose={() => setShowSourcePicker(false)} 
        onConfirm={(selected) => {
          // Mock adding
          setShowSourcePicker(false);
        }}
      />
    </aside>
  );
};

const SessionContextMenu: React.FC<{ onDelete: () => void }> = ({ onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className="p-1 text-text-tertiary hover:text-text-primary hover:bg-white/10 rounded transition-colors"
      >
        <MoreHorizontal size={14} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-32 bg-bg-elevated border border-border-default rounded shadow-xl z-40 py-1 overflow-hidden animate-in fade-in zoom-in-95">
            <button className="w-full text-left px-3 py-1.5 text-[11px] text-text-secondary hover:bg-bg-hover transition-colors">
              Đổi tên
            </button>
            <button className="w-full text-left px-3 py-1.5 text-[11px] text-text-secondary hover:bg-bg-hover transition-colors">
              Ghim session
            </button>
            <div className="h-[1px] bg-border-subtle my-1" />
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
                setIsOpen(false);
              }}
              className="w-full text-left px-3 py-1.5 text-[11px] text-red-400 hover:bg-red-500/10 transition-colors"
            >
              Xóa session...
            </button>
          </div>
        </>
      )}
    </div>
  );
};
