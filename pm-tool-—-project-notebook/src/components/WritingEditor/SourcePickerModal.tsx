import React, { useState } from 'react';
import { X, Upload, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SourcePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (selected: string[]) => void;
}

export const SourcePickerModal: React.FC<SourcePickerModalProps> = ({
  isOpen,
  onClose,
  onConfirm
}) => {
  const [workspaceSources, setWorkspaceSources] = useState([
    { id: 'ws1', name: 'jira-sprint-24.csv', type: 'Jira', meta: '234 tickets', checked: true },
    { id: 'ws2', name: 'SSO-confluence-export.html', type: 'Confluence', meta: '47 pages', checked: false },
    { id: 'ws3', name: 'PRD-SSO-v2.pdf', type: 'PDF', meta: '24 pages', checked: false },
    { id: 'ws4', name: 'meeting-sprint-13-05.mp3', type: 'Audio', meta: '1h 23min', checked: false },
  ]);

  const toggleCheck = (id: string) => {
    setWorkspaceSources(prev => prev.map(s => s.id === id ? { ...s, checked: !s.checked } : s));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-[480px] bg-bg-elevated border border-border-default rounded-xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-bottom border-border-subtle bg-bg-surface/50">
               <h3 className="text-[14px] font-bold text-text-primary">Chọn nguồn cho session này</h3>
               <button onClick={onClose} className="text-text-tertiary hover:text-text-primary p-1 rounded hover:bg-white/5 transition-colors">
                 <X size={16} />
               </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto max-h-[60vh]">
               <div>
                 <div className="text-[11px] font-bold text-text-tertiary uppercase tracking-wider mb-3 opacity-60">Từ workspace (đã import):</div>
                 <div className="space-y-2">
                   {workspaceSources.map(source => (
                     <div 
                      key={source.id} 
                      onClick={() => toggleCheck(source.id)}
                      className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                        source.checked ? 'border-accent-blue/30 bg-accent-blue/5' : 'border-border-subtle hover:border-border-strong bg-white/5'
                      }`}
                     >
                       <div className="flex items-center gap-3">
                         <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                           source.checked ? 'bg-accent-blue border-accent-blue' : 'border-border-strong'
                         }`}>
                           {source.checked && <Check size={10} className="text-white" />}
                         </div>
                         <div className="flex flex-col">
                            <span className={`text-[12px] font-medium transition-colors ${source.checked ? 'text-text-primary' : 'text-text-secondary'}`}>{source.name}</span>
                            <span className="text-[10px] text-text-tertiary">{source.meta}</span>
                         </div>
                       </div>
                       <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white/5 text-text-tertiary">{source.type}</span>
                     </div>
                   ))}
                 </div>
               </div>

               <div>
                 <div className="text-[11px] font-bold text-text-tertiary uppercase tracking-wider mb-3 opacity-60">Thêm file mới (chỉ dùng trong session này):</div>
                 <div className="border-2 border-dashed border-border-default rounded-xl p-8 flex flex-col items-center justify-center gap-3 hover:border-accent-blue/30 hover:bg-accent-blue/5 transition-all group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-text-tertiary group-hover:text-accent-blue group-hover:scale-110 transition-all">
                      <Upload size={20} />
                    </div>
                    <div className="text-center">
                      <div className="text-[13px] font-bold text-text-secondary group-hover:text-text-primary transition-colors">↑ Kéo file vào đây</div>
                      <div className="text-[11px] text-text-tertiary mt-1">PDF, DOCX, MD, TXT, PNG, JPG</div>
                    </div>
                 </div>
                 <p className="text-[10px] text-text-tertiary mt-3 text-center opacity-60 italic">Không index vào workspace knowledge base.</p>
               </div>
            </div>

            <div className="px-6 py-4 bg-bg-surface/50 border-t border-border-subtle flex justify-end gap-3">
               <button onClick={onClose} className="px-4 py-2 text-[12px] font-bold text-text-secondary hover:text-text-primary transition-colors">Hủy</button>
               <button 
                onClick={() => onConfirm(workspaceSources.filter(s => s.checked).map(s => s.id))}
                className="px-6 py-2 bg-accent-blue text-white rounded-lg text-[12px] font-bold shadow-lg shadow-accent-blue/20 hover:scale-105 active:scale-95 transition-all"
               >
                 Xác nhận
               </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
