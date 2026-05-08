import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Sparkles, Newspaper, ChevronRight, LayoutGrid, Plus, Clock, Database, Layers, Cpu, Server } from 'lucide-react';
import { MOCK_NEWS } from '../mockData';
import { Workspace } from '../types';

interface HomeViewProps {
  workspaces: Workspace[];
  onSelectWorkspace: (ws: Workspace) => void;
  onAddWorkspace: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ workspaces, onSelectWorkspace, onAddWorkspace }) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="px-2 py-0.5 rounded-full bg-accent-teal/10 text-accent-teal text-[9px] font-black border border-accent-teal/20 tracking-widest">ACTIVE</span>;
      case 'archived':
        return <span className="px-2 py-0.5 rounded-full bg-accent-amber/10 text-accent-amber text-[9px] font-black border border-accent-amber/20 tracking-widest">ARCHIVED</span>;
      case 'purged':
        return <span className="px-2 py-0.5 rounded-full bg-white/10 text-text-tertiary text-[9px] font-black border border-white/10 tracking-widest">PURGED</span>;
      default:
        return null;
    }
  };

  const getColorClass = (colorId: string) => {
    switch (colorId) {
      case 'indigo': return 'bg-accent-blue';
      case 'teal': return 'bg-accent-teal';
      case 'red': return 'bg-[#F87171]';
      case 'amber': return 'bg-[#FBBF24]';
      case 'green': return 'bg-[#10B981]';
      case 'pink': return 'bg-[#EC4899]';
      default: return 'bg-accent-blue opacity-50';
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#08090C] p-10 scrollbar-hide">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto space-y-12"
      >
        {/* Workspace Hub Section */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/5 rounded-2xl">
                <LayoutGrid size={24} className="text-text-primary opacity-80" />
              </div>
              <h2 className="text-3xl font-black text-text-primary tracking-tight">Workspace Hub</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* New Project Card */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              onClick={onAddWorkspace}
              className="bg-white/2 border-2 border-dashed border-white/5 hover:border-accent-blue/40 rounded-[32px] p-8 flex flex-col items-center justify-center gap-4 cursor-pointer group transition-all min-h-[220px]"
            >
              <div className="w-14 h-14 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-blue group-hover:scale-110 group-hover:bg-accent-blue group-hover:text-white transition-all shadow-xl">
                <Plus size={28} />
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-text-primary">New Project</div>
                <div className="text-xs text-text-tertiary mt-1">Start initializing a new context</div>
              </div>
            </motion.div>

            {workspaces.map(ws => (
              <motion.div 
                key={ws.id}
                whileHover={{ y: -4 }}
                onClick={() => onSelectWorkspace(ws)}
                className="bg-white/2 border border-white/5 hover:border-accent-blue/20 rounded-[32px] p-8 cursor-pointer group transition-all relative overflow-hidden flex flex-col justify-between h-[220px]"
              >
                <div className="flex items-start justify-between relative z-10">
                  <div className={`w-12 h-12 rounded-2xl ${getColorClass(ws.color)} flex items-center justify-center font-black text-xl text-white shadow-xl group-hover:scale-105 transition-transform`}>
                    {ws.name.charAt(0)}
                  </div>
                  {getStatusBadge(ws.status)}
                </div>
                
                <div className="space-y-4 relative z-10 mt-auto">
                  <h3 className="text-xl font-bold text-text-primary group-hover:text-accent-blue transition-colors truncate">{ws.name}</h3>
                  
                  <div className="flex items-center justify-between text-[11px] text-text-tertiary">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5 font-bold"><Database size={12} className="opacity-40" /> {ws.size || '0MB'}</span>
                      <span className="flex items-center gap-1.5 font-bold"><Layers size={12} className="opacity-40" /> {ws.docCount || 0} Docs</span>
                    </div>
                    <ChevronRight size={18} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-accent-blue" />
                  </div>
                </div>

                {/* Aesthetic backgrounds */}
                <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-10 transition-opacity ${getColorClass(ws.color)}`} />
              </motion.div>
            ))}
          </div>
        </section>


        {/* Knowledge Base Section */}
        <section className="bg-white/2 border border-white/5 rounded-[32px] p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-text-primary/5 rounded-lg">
              <Layers size={16} className="text-text-primary opacity-60" />
            </div>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-text-tertiary">Knowledge base</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val: '1,247', label: 'DOCUMENTS INDEXED', color: 'text-accent-blue' },
              { val: '500', label: 'JIRA TICKETS', color: 'text-accent-blue' },
              { val: '47', label: 'CONFLUENCE PAGES', color: 'text-accent-teal' },
              { val: '14h', label: 'AUDIO TRANSCRIBED', color: 'text-accent-purple' }
            ].map((stat, i) => (
              <div key={i} className="space-y-3">
                <div className={`text-4xl font-black tracking-tight ${stat.color}`}>{stat.val}</div>
                <div className="text-[10px] font-black tracking-widest text-text-tertiary opacity-40">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Info Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
          <section className="space-y-6">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-accent-purple/10 rounded-2xl">
                 <Newspaper size={20} className="text-accent-purple" />
               </div>
               <h3 className="text-xl font-bold text-text-primary">Latest News</h3>
            </div>
            <div className="space-y-3">
              {MOCK_NEWS.map(news => (
                <div key={news.id} className="bg-white/2 border border-white/5 rounded-2xl p-5 hover:bg-white/[0.04] cursor-pointer transition-all group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black text-accent-purple uppercase tracking-widest">{news.category}</span>
                    <span className="text-[10px] text-text-tertiary opacity-50">{news.date}</span>
                  </div>
                  <h4 className="text-sm font-bold text-text-primary group-hover:text-accent-blue transition-colors">{news.title}</h4>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-accent-teal/10 rounded-2xl">
                 <BookOpen size={20} className="text-accent-teal" />
               </div>
               <h3 className="text-xl font-bold text-text-primary">User Guide</h3>
            </div>
            <div className="space-y-3">
              {[
                { title: 'Khai tâm AI với tài liệu Jira & Confluence', time: '5 min read' },
                { title: 'Tối ưu hóa Writing cho PRD chuyên nghiệp', time: '3 min read' },
                { title: 'Phân tích Audio họp hành hiệu quả', time: '4 min read' },
              ].map((guide, i) => (
                <div key={i} className="bg-white/2 border border-white/5 rounded-2xl p-5 hover:bg-white/[0.04] cursor-pointer transition-all group flex items-center justify-between">
                  <h4 className="text-sm font-bold text-text-primary group-hover:text-accent-teal transition-colors">{guide.title}</h4>
                  <div className="flex items-center gap-2 text-[10px] text-text-tertiary">
                    <Clock size={12} className="opacity-40" />
                    <span>{guide.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
};
