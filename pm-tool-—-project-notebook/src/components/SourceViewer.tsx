import React, { useState } from 'react';
import { Source } from '../types';
import { X, FileText, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SourceViewerProps {
  source: Source | null;
  onClose: () => void;
  activeCitationIndex: number | null;
  onCitationChange: (index: number) => void;
  availableCitations: { index: number; sourceId: string }[];
}

export const SourceViewer: React.FC<SourceViewerProps> = ({ 
  source, 
  onClose, 
  activeCitationIndex,
  onCitationChange,
  availableCitations
}) => {
  const [activeTab, setActiveTab] = useState<'sum' | 'tr' | 'raw'>('sum');

  if (!source) {
    return (
      <aside className="w-[280px] bg-bg-surface border-l border-border-default flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 rounded-lg border border-border-subtle flex items-center justify-center text-text-tertiary mb-4 opacity-40">
          <FileText size={24} />
        </div>
        <p className="text-[10px] text-text-tertiary leading-relaxed uppercase tracking-wider">
          Click vào source để xem chi tiết
        </p>
      </aside>
    );
  }

  const isCitationMode = activeCitationIndex !== null;

  return (
    <aside className="w-[280px] bg-bg-base border-l border-border-default flex flex-col overflow-hidden">
      {/* Header */}
      <div className="pt-2.5 px-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          {isCitationMode && (
            <button 
              onClick={() => onCitationChange(0)} // Reset by passing dummy or handling in parent
              className="text-[10px] text-accent-purple hover:underline cursor-pointer flex items-center gap-1"
              style={{ color: '#7F77DD' }}
            >
              ← Quay lại source
            </button>
          )}
          {!isCitationMode && (
            <h3 className="text-[10px] uppercase tracking-[0.06em] text-text-tertiary font-bold">SOURCE VIEWER</h3>
          )}
          {isCitationMode && (
            <h3 className="text-[10px] uppercase tracking-[0.06em] text-accent-purple font-black">
              TRÍCH DẪN · {availableCitations.length} NGUỒN
            </h3>
          )}
        </div>
        <button onClick={onClose} className="p-1 hover:bg-white/5 rounded text-text-tertiary transition-colors">
          <X size={14} />
        </button>
      </div>

      {/* Tabs / Citation Tabs */}
      <div className="border-b border-border-subtle shrink-0 mt-2">
        <div className="flex px-3 overflow-x-auto scrollbar-hide">
          {!isCitationMode ? (
            (['sum', 'tr', 'raw'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-2 text-[11px] font-medium transition-all relative border-b-[1.5px] whitespace-nowrap ${
                  activeTab === tab 
                    ? 'text-accent-purple border-accent-purple' 
                    : 'text-text-secondary border-transparent hover:text-text-primary'
                }`}
              >
                {tab === 'sum' ? 'Tóm tắt' : tab === 'tr' ? 'Phân tích' : 'Nội dung'}
              </button>
            ))
          ) : (
            availableCitations.map(cit => (
              <button
                key={cit.index}
                onClick={() => onCitationChange(cit.index)}
                className={`px-3 py-2 text-[11px] font-medium transition-all relative border-b-[1.5px] whitespace-nowrap ${
                  activeCitationIndex === cit.index
                    ? 'text-accent-purple border-accent-purple'
                    : 'text-text-secondary border-transparent hover:text-text-primary'
                }`}
              >
                [{cit.index}] {cit.sourceId.toUpperCase()}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Panel Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 scrollbar-hide">
        {isCitationMode ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
             {source.highlightedChunks?.[activeCitationIndex] && (
               <>
                 <div className="text-[11px] text-text-tertiary/40 leading-relaxed font-mono italic">
                   {source.content.split(source.highlightedChunks[activeCitationIndex])[0]?.slice(-200) || ''}...
                 </div>
                 <div className="bg-[#1D1530] border-l-2 border-accent-purple rounded-r-[3px] p-3 py-2 text-[11px] text-[#C4BFFC] leading-[1.6] relative shadow-lg shadow-accent-purple/5">
                   <div className="absolute -left-[5px] top-2 w-2 h-2 bg-accent-purple rounded-full blur-[2px] opacity-50" />
                   <span className="text-accent-purple mr-1.5 opacity-80">✦</span>
                   {source.highlightedChunks[activeCitationIndex]}
                 </div>
                 <div className="text-[11px] text-text-tertiary/40 leading-relaxed font-mono italic">
                   ...{source.content.split(source.highlightedChunks[activeCitationIndex])[1]?.slice(0, 200) || ''}
                 </div>
               </>
             )}
          </motion.div>
        ) : (
          <>
            {activeTab === 'sum' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                <div className="p-3 rounded bg-bg-elevated border border-border-default space-y-2">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-text-tertiary">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      source.type === 'jira' ? 'bg-[#378ADD]' :
                      source.type === 'confluence' ? 'bg-[#1D9E75]' :
                      source.type === 'pdf' ? 'bg-[#EF9F27]' : 'bg-[#7F77DD]'
                    }`} />
                    <span className={source.type === 'jira' ? 'text-[#378ADD]' : 'text-text-secondary'}>
                      {source.id.toUpperCase()}
                    </span>
                    <span>·</span>
                    <span>{source.type.charAt(0).toUpperCase() + source.type.slice(1)}</span>
                    <span>·</span>
                    <span className="text-accent-amber">{source.priority || 'Medium'}</span>
                  </div>
                  <h2 className="text-xs font-medium text-text-primary leading-tight">{source.title}</h2>
                  <div className="text-[10px] text-text-tertiary">
                    Sprint 24 · {source.assignee || 'Unassigned'} · {source.lastUpdated}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] text-text-secondary leading-relaxed">
                    {source.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-border-subtle">
                  <div className="text-[10px] font-black tracking-widest text-text-tertiary uppercase">CHỦ ĐỀ CHÍNH</div>
                  <div className="flex flex-wrap gap-2">
                    {source.topics.map(topic => (
                      <span key={topic} className="px-2 py-0.5 bg-bg-elevated border border-border-default rounded-[3px] text-[10px] text-text-secondary hover:border-accent-purple cursor-pointer transition-all">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-border-subtle">
                  <div className="text-[10px] font-black tracking-widest text-text-tertiary uppercase">HỎI NHANH</div>
                  <div className="space-y-1">
                    {[
                      'Liệt kê requirements',
                      'Edge cases cần xử lý?'
                    ].map((q, i) => (
                      <button key={i} className="w-full text-left p-2.5 rounded bg-bg-elevated border border-border-subtle text-[11px] text-text-secondary hover:border-accent-purple hover:text-text-primary transition-all flex items-center justify-between group">
                        {q}
                        <Zap size={10} className="opacity-0 group-hover:opacity-100 text-accent-purple" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'tr' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
                {[
                  { title: 'Tóm tắt chính', desc: 'Rút gọn thành bullet points', icon: 'Σ', color: 'rgba(79,142,247,0.15)', text: '#4F8EF7' },
                  { title: 'Requirements', desc: 'Trích xuất Functional Specs', icon: '≡', color: 'rgba(127,119,221,0.15)', text: '#7F77DD' },
                  { title: 'User Stories', desc: 'Chuẩn Acceptance Criteria', icon: 'U', color: 'rgba(239,159,39,0.15)', text: '#EF9F27' },
                  { title: 'Gaps & Thiếu sót', desc: 'AI tự review tài liệu', icon: '⚠', color: 'rgba(239,68,68,0.15)', text: '#EF4444' }
                ].map((t, i) => (
                  <div key={i} className="flex items-center gap-3 py-3 border-b border-border-subtle last:border-0 group cursor-pointer">
                    <div 
                      className="w-6 h-6 shrink-0 rounded flex items-center justify-center text-[10px] font-bold"
                      style={{ backgroundColor: t.color, color: t.text }}
                    >
                      {t.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-medium text-text-primary group-hover:text-accent-purple transition-colors">{t.title}</div>
                      <div className="text-[10px] text-text-tertiary truncate">{t.desc}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'raw' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="text-[10px] text-text-tertiary">
                   <div className="font-bold text-text-secondary mb-1">{source.id.toUpperCase()} · {source.type.toUpperCase()} · {source.priority || 'Medium'}</div>
                   <div>Sprint 24 · {source.status} · {source.reporter}</div>
                </div>
                <div className="h-[0.5px] bg-border-subtle" />
                <div className="text-[10px] leading-relaxed text-text-muted font-mono whitespace-pre-wrap select-text">
                  {source.content}
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </aside>
  );
};
