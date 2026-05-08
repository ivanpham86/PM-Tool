import React, { useState } from 'react';
import { Message, Citation } from '../types';
import { FileText, Copy, Plus, Trash2, Clock, Sparkles, BookOpen, Layers } from 'lucide-react';
import { MOCK_HISTORY, MOCK_SOURCES } from '../mockData';

interface ChatPanelProps {
  messages: Message[];
  onCitationClick: (id: string, index: number) => void;
  activeCitationIndex: number | null;
  onNewChat: () => void;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({ 
  messages, 
  onCitationClick, 
  activeCitationIndex,
  onNewChat 
}) => {
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState(MOCK_HISTORY);

  const contextUsage = 92; // Mocking context usage for demo

  const getSourceIcon = (type: string) => {
    switch (type) {
      case 'jira': return <FileText size={12} className="text-accent-blue" />;
      case 'confluence': return <BookOpen size={12} className="text-accent-teal" />;
      default: return <Layers size={12} className="text-accent-purple" />;
    }
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="flex-1 flex flex-col bg-transparent overflow-hidden min-w-0">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
        {messages.map(msg => (
          <div key={msg.id} className="space-y-4">
            {/* Assistant Bubble */}
            <div className="flex gap-4 max-w-[95%]">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex-shrink-0 flex items-center justify-center border border-white/10 shadow-lg">
                <Sparkles size={16} className="text-accent-purple" />
              </div>
              <div className="space-y-4 flex-1">
                <div className="bg-[#1A1D24] border border-white/5 rounded-2xl p-5 space-y-4 shadow-xl">
                  <div className="text-[13px] leading-[1.6] text-[#D1D5DB] whitespace-pre-line">
                    {/* Simplified Markdown Mockup */}
                    {(msg.content || '').split(/(\[\d+\])/).map((part, i) => {
                      const citationMatch = part.match(/\[(\d+)\]/);
                      if (citationMatch) {
                        const ctxIndex = parseInt(citationMatch[1]);
                        const citation = (msg.citations || []).find(c => c.index === ctxIndex);
                        const isActive = activeCitationIndex === ctxIndex;
                        return (
                          <span 
                            key={i} 
                            onClick={() => citation && onCitationClick(citation.sourceId, ctxIndex)}
                            className={`inline-flex items-center gap-1 bg-[#1D1530] border rounded-[3px] px-1 font-mono text-[9px] cursor-pointer transition-all vertical-middle h-4 mb-0.5 ${
                              isActive 
                                ? 'border-[#7F77DD] text-[#C4BFFC] shadow-[0_0_8px_rgba(127,119,221,0.3)]' 
                                : 'border-[#4A3B7A] text-[#9D93E8] hover:bg-[#2A2050] hover:border-[#7F77DD] hover:text-[#C4BFFC]'
                            }`}
                          >
                            [{ctxIndex}] {citation?.sourceId.toUpperCase()}
                          </span>
                        );
                      }
                      // Handle bold
                      const boldParts = part.split(/(\*\*.*?\*\*)/);
                      return boldParts.map((bp, j) => {
                        if (bp.startsWith('**') && bp.endsWith('**')) {
                          return <strong key={j} className="font-bold text-white tracking-tight">{bp.slice(2, -2)}</strong>;
                        }
                        return bp;
                      });
                    })}
                  </div>

                  {/* Citation Chips Row */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-3">
                      {msg.citations.map(cit => {
                        const source = MOCK_SOURCES.find(s => s.id === cit.sourceId);
                        const isActive = activeCitationIndex === cit.index;
                        return (
                          <button 
                            key={cit.index}
                            onClick={() => onCitationClick(cit.sourceId, cit.index)}
                            className={`flex items-center gap-1.5 px-2 py-0.5 border rounded-[3px] text-[9px] transition-all group ${
                              isActive
                                ? 'bg-[#1D1530] border-[#7F77DD] text-[#C4BFFC]'
                                : 'bg-transparent border-white/10 text-text-secondary hover:border-accent-purple hover:text-text-primary'
                            }`}
                          >
                            <div className={`w-1 h-1 rounded-full ${
                              source?.type === 'jira' ? 'bg-[#378ADD]' :
                              source?.type === 'confluence' ? 'bg-[#1D9E75]' :
                              source?.type === 'pdf' ? 'bg-[#EF9F27]' : 'bg-[#7F77DD]'
                            }`} />
                            <span className="font-semibold uppercase">{cit.sourceId.toUpperCase()}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Response Actions */}
            <div className="flex items-center gap-2 px-12">
              {!msg.isGreeting && (
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-accent-teal/50 text-accent-teal text-[11px] hover:bg-accent-teal/10 transition-all font-medium">
                  <FileText size={12} />
                  Mở trong Writing →
                </button>
              )}
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-text-secondary text-[11px] hover:bg-white/5 hover:text-text-primary transition-all">
                <Copy size={12} />
                Copy
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="border-t border-border-subtle bg-bg-base/50 shrink-0">
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between text-[10px] px-2 uppercase tracking-tight">
            <div className="flex items-center gap-3">
              <span className="text-text-tertiary">Context Memory</span>
              <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${
                    contextUsage > 90 ? 'bg-[#EF4444]' :
                    contextUsage > 80 ? 'bg-[#EF6427]' :
                    contextUsage > 60 ? 'bg-accent-amber' : 'bg-accent-teal'
                  }`} 
                  style={{ width: `${contextUsage}%` }} 
                />
              </div>
              <span className={`font-medium ${
                contextUsage > 90 ? 'text-[#EF4444]' :
                contextUsage > 60 ? 'text-accent-amber' : 'text-accent-blue'
              }`}>
                {contextUsage}% · 4 turns
              </span>

              {contextUsage > 90 && (
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-[#EF9999] animate-pulse">
                  <span>⚠</span>
                  <span>Context gần đầy</span>
                </div>
              )}
            </div>
            
            <button 
              onClick={onNewChat}
              className="px-2 py-1 bg-white/5 border border-white/10 rounded-[4px] text-text-tertiary hover:text-accent-blue hover:border-accent-blue/50 hover:bg-accent-blue/5 transition-all font-bold group flex items-center gap-1.5"
            >
              <Plus size={10} className="group-hover:rotate-90 transition-transform" />
              Chủ đề mới
            </button>
          </div>
          
          <div className="relative">
            <textarea 
              placeholder="Ask anything about your project..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 pr-24 outline-none focus:border-accent-blue/50 resize-none h-14 text-[13px] text-text-primary placeholder:text-text-tertiary transition-all"
            />
          <div className="absolute right-3 bottom-3 flex gap-2">
            <button 
              onClick={onNewChat}
              title="New Chat"
              className="p-2 text-text-tertiary hover:text-accent-blue transition-colors hover:bg-accent-blue/10 rounded-lg group relative"
            >
              <Plus size={16} />
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-bg-surface border border-border-subtle px-2 py-1 rounded text-[10px] text-text-primary whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                New Chat
              </span>
            </button>
            <button 
              disabled={!inputValue}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                inputValue ? 'bg-accent-blue text-white hover:bg-accent-blue/90' : 'bg-accent-blue/20 text-white/30'
              }`}
            >
              Send
            </button>
          </div>
        </div>
      </div>

      {/* Chat History Section (Below Input) */}
        {history.length > 0 && (
          <div className="px-5 py-3 border-t border-white/5 bg-bg-base/30">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock size={12} className="text-text-tertiary" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-text-tertiary opacity-80">Lịch sử gần đây</span>
              </div>
              <button 
                onClick={clearHistory}
                className="text-[10px] text-accent-red/60 hover:text-red-400 flex items-center gap-1 transition-all"
              >
                <Trash2 size={10} /> Xóa tất cả
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1">
              {history.slice(0, 5).map(item => (
                <div key={item.id} className="flex items-center justify-between py-1 group cursor-pointer hover:bg-white/5 px-2 rounded -ml-2">
                  <span className="text-[11px] text-text-tertiary group-hover:text-text-secondary transition-colors truncate flex-1">{item.title}</span>
                  <span className="text-[10px] text-text-tertiary opacity-40 ml-2 font-mono shrink-0">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
