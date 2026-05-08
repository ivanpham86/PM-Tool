import React, { useState, useCallback, useEffect } from 'react';
import { Source } from '../types';
import { 
  Upload, X, ChevronDown, AlertCircle, Trash2, 
  Search, Check, FileText, Mic, Layout, Database,
  ArrowBigRight, Info, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_STORAGE } from '../mockData';

export type ImportMode = 'notebook' | 'writing' | 'audio' | 'sources';

interface ImportPanelProps {
  mode: ImportMode;
  onModeChange: (mode: ImportMode) => void;
  sources: Source[];
  writingTemplates: Source[];
  audioRecordings: Source[];
  onRemove: (id: string, mode: ImportMode) => void;
  onUpdate: (id: string) => void;
  workspaceName?: string;
}

interface UploadingFile {
  id: string;
  name: string;
  status: 'detecting' | 'parsing' | 'chunking' | 'embedding' | 'indexing' | 'done' | 'analyzing' | 'transcribing' | 'diarizing';
  progress: number;
  stageText: string;
  type?: string;
}

export const ImportPanel: React.FC<ImportPanelProps> = ({ 
  mode,
  onModeChange,
  sources, 
  writingTemplates,
  audioRecordings,
  onRemove, 
  onUpdate,
  workspaceName = 'SSO Implementation' 
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([]);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [duplicateFile, setDuplicateFile] = useState<Source | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [fileSizeWarning, setFileSizeWarning] = useState<{name: string, size: number, limit: number} | null>(null);
  const [expandedSourceId, setExpandedSourceId] = useState<string | null>(null);
  const [ticketSearch, setTicketSearch] = useState('');
  const [ticketFilter, setTicketFilter] = useState<'all' | 'open' | 'in_progress' | 'done'>('all');

  // Simulation Logic
  const simulateNotebookUpload = (file: File) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newFile: UploadingFile = {
      id, name: file.name, status: 'detecting', progress: 0, 
      stageText: 'Phát hiện định dạng: ' + (file.name.split('.').pop()?.toUpperCase() || 'UNKNOWN')
    };
    setUploadingFiles(prev => [newFile, ...prev]);

    setTimeout(() => {
      setUploadingFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'parsing', progress: 30, stageText: 'Đang parse 487 tickets...' } : f));
      setTimeout(() => {
        setUploadingFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'chunking', progress: 50, stageText: 'Chia thành 512 chunks' } : f));
        setTimeout(() => {
          setUploadingFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'embedding', progress: 70, stageText: 'Embedding 349/512...' } : f));
          setTimeout(() => {
            setUploadingFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'indexing', progress: 95, stageText: 'Đang index vào Meilisearch...' } : f));
            setTimeout(() => {
              setUploadingFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'done', progress: 100, stageText: '✓ Hoàn tất · 487 tickets · 512 chunks' } : f));
              setTimeout(() => setUploadingFiles(prev => prev.filter(f => f.id !== id)), 1500);
            }, 500);
          }, 2000);
        }, 500);
      }, 1000);
    }, 500);
  };

  const simulateAudioUpload = (file: File) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newFile: UploadingFile = {
      id, name: file.name, status: 'analyzing', progress: 0, 
      stageText: 'Đang phân tích file audio...'
    };
    setUploadingFiles(prev => [newFile, ...prev]);

    setTimeout(() => {
      setUploadingFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'detecting', progress: 15, stageText: 'Chuẩn bị ASR model (Gipformer)...' } : f));
      setTimeout(() => {
        setUploadingFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'transcribing', progress: 45, stageText: 'Transcript đoạn 1/8...' } : f));
        setTimeout(() => {
          setUploadingFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'diarizing', progress: 80, stageText: 'Nhận dạng speakers (diarization)...' } : f));
          setTimeout(() => {
            setUploadingFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'indexing', progress: 95, stageText: 'Đang index...' } : f));
            setTimeout(() => {
              setUploadingFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'done', progress: 100, stageText: '✓ Hoàn tất · 1h 23min · 3 speakers · 432 chunks' } : f));
              setTimeout(() => setUploadingFiles(prev => prev.filter(f => f.id !== id)), 1500);
            }, 500);
          }, 2000);
        }, 1500);
      }, 1000);
    }, 500);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    files.forEach((file: File) => {
      // Check limits
      const limit = mode === 'writing' ? 10 : mode === 'audio' ? 500 : 100; // in MB simplified
      if (file.name.endsWith('.pdf') && file.size > 30 * 1024 * 1024) {
         setFileSizeWarning({ name: file.name, size: Math.round(file.size / (1024*1024)), limit: 30 });
         return;
      }
      
      if (mode === 'audio') simulateAudioUpload(file);
      else simulateNotebookUpload(file);
    });
  }, [mode]);

  const getSourceColor = (type: string) => {
    switch (type) {
      case 'jira': return 'var(--color-source-jira)';
      case 'confluence': return 'var(--color-source-confluence)';
      case 'pdf': return 'var(--color-source-pdf)';
      case 'audio': return 'var(--color-source-audio)';
      default: return 'var(--color-source-md)';
    }
  };

  const getHeaderInfo = () => {
    switch (mode) {
      case 'notebook': return { icon: '📋', label: 'Notebook Sources' };
      case 'writing': return { icon: '✏️', label: 'Writing Templates' };
      case 'audio': return { icon: '🎤', label: 'Audio Recordings' };
      case 'sources': return { icon: '📂', label: 'Sources Panel' };
    }
  };

  const currentHeader = getHeaderInfo();

  return (
    <div className="flex-1 flex flex-col bg-bg-base overflow-hidden font-sans">
      {/* Topbar 48px */}
      <div className="h-12 border-b border-border-subtle bg-bg-surface px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button className="text-text-secondary hover:text-text-primary transition-colors">
            <span className="text-[13px]">← {workspaceName}</span>
          </button>
          <span className="text-text-muted">/</span>
          <div className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
             <span>{currentHeader.icon}</span>
             <span>{currentHeader.label}</span>
          </div>
        </div>
        
        {/* Tab switcher */}
        <div className="flex gap-1 h-8 bg-bg-base p-1 rounded-md border border-border-subtle">
           {(['notebook', 'writing', 'audio', 'sources'] as const).map(m => (
             <button 
               key={m}
               onClick={() => onModeChange(m)}
               className={`px-3 flex items-center text-[11px] font-bold uppercase tracking-wider rounded transition-all ${
                 mode === m ? 'bg-bg-selected text-text-primary shadow-sm' : 'text-text-tertiary hover:text-text-secondary'
               }`}
             >
               {m}
             </button>
           ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
        <div className="flex gap-6 mb-6">
          {/* Left: Drop Zone (240px height) */}
          <div className="flex-1 relative h-[240px]">
            <div 
              onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
              className={`h-full border-2 border-dashed rounded-lg flex flex-col items-center justify-center transition-all px-8 text-center bg-bg-surface ${
                isDragOver 
                  ? 'border-accent-blue bg-accent-blue/5' 
                  : 'border-border-strong hover:border-border-default'
              }`}
            >
              {fileSizeWarning ? (
                <div className="w-full text-left bg-accent-amber/10 border border-accent-amber/30 rounded-lg p-5 space-y-4">
                  <div className="flex gap-3">
                    <AlertCircle className="text-accent-amber shrink-0" size={20} />
                    <div>
                      <div className="text-[13px] font-bold text-text-primary mb-1">
                        ⚠ "{fileSizeWarning.name}" · {fileSizeWarning.size} MB
                      </div>
                      <p className="text-[11px] text-text-tertiary leading-relaxed">
                        Vượt giới hạn PDF scan: {fileSizeWarning.limit} MB. File này là PDF scan (không có text layer).
                        <br />
                        Gợi ý: Chia file &lt; {fileSizeWarning.limit} MB hoặc dùng PDF có text layer (giới hạn 50 MB).
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setFileSizeWarning(null)} className="px-4 h-7 text-[11px] font-bold text-text-tertiary bg-white/5 hover:bg-white/10 rounded transition-all">Bỏ qua</button>
                    <button className="px-4 h-7 text-[11px] font-bold text-text-secondary bg-white/5 hover:bg-white/10 rounded transition-all">Tìm hiểu thêm</button>
                  </div>
                </div>
              ) : (
                <>
                  <Upload size={32} className="text-text-tertiary mb-4" />
                  <h3 className="text-sm text-text-secondary mb-1">Kéo file vào đây để import</h3>
                  <div className="flex justify-center gap-2 mb-6">
                    {mode === 'notebook' ? (
                      ['CSV','JSON','HTML','PDF','DOCX','MD','MP3','M4A','MP4'].map(tag => (
                        <span key={tag} className="text-[11px] text-text-tertiary font-mono">{tag}</span>
                      ))
                    ) : mode === 'writing' ? (
                      ['DOCX','MD','PDF','TXT'].map(tag => (
                        <span key={tag} className="text-[11px] text-text-tertiary font-mono">{tag}</span>
                      ))
                    ) : (
                      ['MP3','M4A','MP4','WAV'].map(tag => (
                        <span key={tag} className="text-[11px] text-text-tertiary font-mono">{tag}</span>
                      ))
                    )}
                  </div>
                  
                  {mode !== 'notebook' && (
                    <div className="mb-4 text-[11px] text-text-tertiary">
                       {mode === 'writing' ? 'Tối đa 10 MB/file · Template ngắn tốt hơn (1–5 trang)' : 'Tối đa 500 MB · ~3 giờ khuyến nghị · Hỗ trợ tiếng Việt'}
                    </div>
                  )}

                  {mode === 'audio' && (
                    <div className="mb-4 text-[10px] text-text-muted font-mono flex items-center gap-2">
                      <HelpCircle size={10} />
                      ⏱ Ước tính: 1h audio = ~15 phút xử lý (Win 8GB) · ~8 phút (Mac 16GB)
                    </div>
                  )}
                  
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-text-tertiary">--------- hoặc ---------</span>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <label className="h-[30px] px-4 flex items-center bg-transparent border border-border-strong rounded-md text-[12px] text-text-secondary cursor-pointer hover:border-border-default transition-all">
                      Chọn file
                      <input type="file" multiple className="hidden" />
                    </label>
                    <button className="h-[30px] px-4 bg-transparent border border-border-strong rounded-md text-[12px] text-text-secondary hover:border-border-default transition-all">
                      Chọn thư mục
                    </button>
                  </div>
                </>
              )}

              {isDragOver && !fileSizeWarning && (
                <div className="absolute inset-0 bg-bg-base/40 backdrop-blur-sm flex items-center justify-center z-10">
                   <div className="bg-bg-elevated border border-accent-blue rounded-lg px-8 py-4 flex flex-col items-center gap-3 shadow-2xl">
                     <Upload size={32} className="text-accent-blue animate-bounce" />
                     <span className="text-accent-blue font-bold text-base">Thả file để import</span>
                   </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: File List (flex:1) */}
          <div className="flex-[1.2] flex flex-col gap-4 min-w-0">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-text-tertiary">
                    {mode === 'notebook' ? 'NOTEBOOK SOURCES' : mode === 'writing' ? 'WRITING TEMPLATES' : 'AUDIO RECORDINGS'}
                  </span>
                  <span className="text-[10px] text-text-tertiary tracking-tighter">
                    · {mode === 'notebook' ? `${sources.length} files · ${MOCK_STORAGE.totalChunks.toLocaleString()} chunks active` : `${mode === 'writing' ? writingTemplates.length : audioRecordings.length} ${mode === 'writing' ? 'templates' : 'recordings'}`}
                  </span>
                </div>
                <button className="text-[10px] font-bold text-accent-red hover:underline uppercase tracking-tight">Xóa tất cả</button>
             </div>

             <div className="flex-1 min-h-[170px] overflow-y-auto pr-1 scrollbar-hide space-y-1.5">
                {uploadingFiles.map(file => (
                  <div key={file.id} className="bg-bg-elevated rounded-md border border-border-default p-3 space-y-2 relative overflow-hidden group">
                     {/* Shimmer for embedding */}
                     {file.status === 'embedding' && (
                       <div className="absolute inset-y-0 -left-full w-full bg-gradient-to-r from-transparent via-accent-purple/5 to-transparent animate-[shimmer_2s_infinite]" />
                     )}
                     
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 truncate">
                           <span className="text-sm">{mode === 'audio' ? '🎤' : '📋'}</span>
                           <span className="text-[13px] text-text-primary font-medium truncate">{file.name}</span>
                        </div>
                        <button 
                          onClick={() => setUploadingFiles(prev => prev.filter(f => f.id !== file.id))}
                          className="text-[10px] text-text-tertiary hover:text-accent-red font-bold"
                        >
                          [Hủy]
                        </button>
                     </div>
                     <div className="h-0.5 bg-border-subtle rounded-full overflow-hidden">
                        <motion.div 
                          className={`h-full transition-all duration-300 ${
                            file.status === 'done' ? 'bg-accent-teal' : 
                            file.status === 'embedding' || file.status === 'transcribing' ? 'bg-accent-purple' : 
                            'bg-accent-blue'
                          }`}
                          initial={{ width: 0 }}
                          animate={{ width: `${file.progress}%` }}
                        />
                     </div>
                     <div className="flex items-center justify-between text-[11px] text-text-tertiary">
                        <span className="font-mono">stage: {file.status} · {file.stageText}</span>
                        <span>{file.progress < 100 ? '~8 giây còn lại' : ''}</span>
                     </div>
                  </div>
                ))}

                {(mode === 'notebook' || mode === 'sources' ? sources : mode === 'writing' ? writingTemplates : audioRecordings).map(source => (
                  <div key={source.id} className="group relative">
                    {mode === 'writing' ? (
                      <div className="bg-bg-surface border border-border-subtle rounded-md p-4 hover:bg-bg-hover transition-all duration-200 border-l-[3px] border-l-accent-blue relative overflow-hidden">
                         <button className="absolute top-3 right-3 text-text-tertiary opacity-0 group-hover:opacity-100 hover:text-accent-red transition-all">
                           <Trash2 size={14} />
                         </button>
                         <div className="flex flex-col gap-2">
                           <div className="flex items-center gap-2">
                              <span className="text-sm">✏️</span>
                              <span className="text-[13px] text-text-primary font-bold">{source.name}</span>
                           </div>
                           <div className="flex gap-2">
                             {(source.tags || []).map(tag => (
                               <span key={tag} className="px-1.5 py-0.5 bg-accent-blue/10 text-accent-blue text-[9px] font-bold rounded uppercase tracking-tighter">[{tag}]</span>
                             ))}
                           </div>
                           <p className="text-[11px] text-text-muted font-mono whitespace-pre-wrap truncate h-4 italic">
                             "{source.preview}"
                           </p>
                           <div className="mt-2 pt-2 border-t border-border-subtle flex items-center justify-between">
                              <span className="text-[10px] text-text-tertiary">
                                {source.sections} sections · {source.words?.toLocaleString()} từ · {source.date}
                              </span>
                              <button className="text-[11px] font-bold text-accent-blue opacity-0 group-hover:opacity-100 transition-all">
                                Dùng template →
                              </button>
                           </div>
                         </div>
                      </div>
                    ) : (
                      <div className="bg-bg-elevated rounded-md hover:bg-bg-hover transition-all duration-200 p-3 overflow-hidden border-l-[3px] border-l-transparent group/item" 
                           style={{ borderLeftColor: getSourceColor(source.type) }}>
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 truncate">
                               <span className="text-sm">{source.type === 'audio' ? '🎤' : source.type === 'pdf' ? '📑' : source.type === 'jira' ? '📋' : '📄'}</span>
                               <span className="text-[13px] text-text-primary truncate">{source.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              {source.type === 'jira' && (
                                <button className="text-text-tertiary hover:text-text-primary">
                                  <ChevronDown size={14} />
                                </button>
                              )}
                              <button 
                                onClick={() => setConfirmDeleteId(source.id)}
                                className="opacity-0 group-hover/item:opacity-100 text-text-tertiary hover:text-accent-red transition-all"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                         </div>
                         <div className="mt-1 flex items-center gap-2 text-[11px] text-text-tertiary">
                            <span className="font-mono text-[10px]">{source.meta}</span>
                            <span className="text-text-muted">·</span>
                            <span className="font-mono text-[10px]">{source.date}</span>
                            {source.daysAgo >= 7 && (
                              <span className="px-1.5 py-0.5 rounded-[3px] text-[9px] font-bold bg-accent-amber/10 text-accent-amber">
                                ⚠ {source.daysAgo} ngày
                              </span>
                            )}
                         </div>

                         {/* Transcription status for audio */}
                         {source.type === 'audio' && (
                            <div className="mt-3 space-y-1.5">
                               <div className="h-0.5 w-full bg-border-subtle rounded-full overflow-hidden">
                                 <div className={`h-full ${source.status === 'done' ? 'bg-accent-teal' : 'bg-accent-purple animate-pulse overflow-hidden'}`} 
                                      style={{ width: source.status === 'done' ? '100%' : '68%' }} />
                               </div>
                               <div className="flex items-center justify-between">
                                  <span className={`text-[10px] font-bold ${source.status === 'done' ? 'text-accent-teal' : 'text-accent-purple'}`}>
                                    {source.status === 'done' ? '✓ Transcript hoàn tất' : 'Đang transcript... 68%'}
                                  </span>
                                  {source.status === 'done' && (
                                    <button className="text-[10px] font-bold text-accent-blue hover:underline">
                                      Mở transcript →
                                    </button>
                                  )}
                               </div>
                            </div>
                         )}

                         {/* Inline delete confirm */}
                         <AnimatePresence>
                           {confirmDeleteId === source.id && (
                             <motion.div 
                               initial={{ height: 0, opacity: 0 }}
                               animate={{ height: 'auto', opacity: 1 }}
                               exit={{ height: 0, opacity: 0 }}
                               className="bg-bg-elevated border-t border-border-subtle mt-3 pt-3 flex flex-col gap-3 overflow-hidden"
                             >
                               <p className="text-[11px] text-text-primary">
                                 Xóa "{source.name}"? Sẽ xóa {source.chunks || 'dữ liệu liên quan'} chunks.
                               </p>
                               <div className="flex gap-2">
                                  <button onClick={() => setConfirmDeleteId(null)} className="flex-1 h-7 text-[10px] bg-white/5 rounded hover:bg-white/10 transition-all font-bold">Hủy</button>
                                  <button onClick={() => { onRemove(source.id, mode); setConfirmDeleteId(null); }} className="flex-1 h-7 text-[10px] bg-accent-red text-white rounded hover:bg-accent-red/90 transition-all font-bold">Xóa</button>
                               </div>
                             </motion.div>
                           )}
                         </AnimatePresence>
                      </div>
                    )}
                  </div>
                ))}
             </div>
             
             {/* Storage Usage Bar */}
             <div className="pt-4 border-t border-border-subtle space-y-3">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-2">
                      <span className="text-[11px] text-text-tertiary">Đã dùng: 1.2 GB / 2 GB</span>
                      <div className="w-20 h-1 bg-border-subtle rounded-full overflow-hidden">
                        <div className="h-full bg-accent-teal" style={{ width: '60%' }} />
                      </div>
                      <span className="text-[11px] text-text-secondary font-bold">60%</span>
                   </div>
                   <div className="text-[11px] text-text-tertiary font-mono">
                     1,847 chunks đã index
                   </div>
                </div>
                {60 > 90 && (
                  <div className="text-[10px] text-accent-red font-bold flex items-center gap-1">
                    <span>⚠</span> Sắp đầy — xem xét xóa file cũ
                  </div>
                )}
             </div>
          </div>
        </div>

        {/* Guide Section (collapsible) */}
        <div className="border border-border-subtle rounded-lg bg-bg-surface overflow-hidden transition-all">
          <button 
            onClick={() => setIsGuideOpen(!isGuideOpen)}
            className="w-full h-10 px-4 flex items-center justify-between text-[12px] text-text-secondary hover:text-text-primary transition-colors"
          >
            <div className="flex items-center gap-2 font-bold">
              <span>💡</span>
              <span className="uppercase tracking-wider">Cách export và giới hạn file</span>
            </div>
            <ChevronDown size={14} className={`transition-transform ${isGuideOpen ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {isGuideOpen && (
              <motion.div 
                initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                className="overflow-hidden bg-bg-surface"
              >
                <div className="p-6 pt-0">
                  {mode === 'notebook' ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                       <div className="space-y-3">
                          <div className="text-[11px] font-bold text-text-primary flex items-center gap-2 uppercase tracking-widest border-b border-border-subtle pb-1">
                            <span className="text-accent-blue">📋</span> JIRA
                          </div>
                          <div className="text-[12px] text-text-secondary leading-[1.7] space-y-2">
                            <p>Issues → Export → CSV (All fields + comments).</p>
                            <p>Giới hạn: 1,000/lần. Filter theo sprint.</p>
                            <p>Cột bắt buộc: <span className="font-mono text-accent-amber">Issue Key, Summary, Status</span>.</p>
                            <p className="text-[11px]">Limit: CSV/JSON ≤ <span className="font-mono text-accent-amber">100 MB</span></p>
                          </div>
                       </div>
                       <div className="space-y-3">
                          <div className="text-[11px] font-bold text-text-primary flex items-center gap-2 uppercase tracking-widest border-b border-border-subtle pb-1">
                            <span className="text-accent-teal">📄</span> CONFLUENCE
                          </div>
                          <div className="text-[12px] text-text-secondary leading-[1.7] space-y-2">
                            <p>Space → Export → HTML. Hoặc dùng:</p>
                            <code className="bg-bg-elevated px-1.5 py-0.5 rounded text-accent-teal text-[11px]">pip install confluence-markdown-exporter</code>
                            <p>Macro draw.io/Gliffy bị bỏ qua.</p>
                            <p className="text-[11px]">Limit: HTML ≤ <span className="font-mono text-accent-amber">100 MB</span>, MD ZIP ≤ <span className="font-mono text-accent-amber">200 MB</span></p>
                          </div>
                       </div>
                       <div className="space-y-3">
                          <div className="text-[11px] font-bold text-text-primary flex items-center gap-2 uppercase tracking-widest border-b border-border-subtle pb-1">
                            <span className="text-accent-amber">📑</span> PDF / DOCX
                          </div>
                          <div className="text-[12px] text-text-secondary leading-[1.7] space-y-2">
                            <p>Kéo thả trực tiếp. Scan cần DPI ≥ 200.</p>
                            <p>PDF text layer ≤ <span className="font-mono text-accent-amber">50 MB</span>.</p>
                            <p>PDF scan ≤ <span className="font-mono text-accent-amber">30 MB</span>.</p>
                            <p>DOCX ≤ <span className="font-mono text-accent-amber">50 MB</span>. Mật khẩu: unlock trước.</p>
                          </div>
                       </div>
                    </div>
                  ) : mode === 'writing' ? (
                    <div className="space-y-4">
                       <div className="text-[11px] font-bold text-text-primary flex items-center gap-2 uppercase tracking-widest border-b border-border-subtle pb-1">
                         <span className="text-accent-blue">✏️</span> TEMPLATE FILES
                       </div>
                       <div className="text-[12px] text-text-secondary leading-[1.7] space-y-3">
                         <div className="flex gap-10">
                            <p>Limit: DOCX/PDF ≤ <span className="font-mono text-accent-amber">10 MB</span> · MD/TXT ≤ <span className="font-mono text-accent-amber">5 MB</span> · Tối đa 20 templates</p>
                         </div>
                         <p>Template tốt là template <span className="text-text-primary font-bold">NGẮN (1–5 trang)</span>: chỉ giữ skeleton, bỏ content dài dòng.</p>
                         <p>Khuyến nghị: PRD ≤ 2 trang, User Story ≤ 1 trang.</p>
                       </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                       <div className="text-[11px] font-bold text-text-primary flex items-center gap-2 uppercase tracking-widest border-b border-border-subtle pb-1">
                         <span className="text-accent-purple">🎤</span> AUDIO RECORDINGS
                       </div>
                       <div className="text-[12px] text-text-secondary leading-[1.7] space-y-3">
                         <p>Limit: ≤ <span className="font-mono text-accent-amber">500 MB</span> · Khuyến nghị ≤ 3 giờ/file</p>
                         <p>Format tốt: MP3 128kbps+ hoặc M4A. MP4: chỉ xử lý audio track.</p>
                         <div className="grid grid-cols-3 gap-4 text-[11px] bg-bg-elevated p-3 rounded-md">
                            <div>30min → ~8–10 phút (Win)</div>
                            <div>1h → ~15–20 phút (Win)</div>
                            <div>3h → ~45–60 phút (Win)</div>
                         </div>
                         <p>Tips: mic &lt; 1m, giới thiệu tên đầu buổi, Zoom separate audio tracks.</p>
                       </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Status Bar 24px */}
      <div className="h-6 bg-bg-surface border-t border-border-subtle flex items-center px-4 shrink-0 justify-between">
         <div className="flex items-center gap-4 text-[10px] text-text-muted font-mono">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-teal" />
              <span>Database: Connected</span>
            </div>
            <span>·</span>
            <span>VRAM: 1.2GB/16GB</span>
            <span>·</span>
            <span>GPU: RTX 4090 Mobile</span>
         </div>
         <div className="text-[10px] text-text-muted font-mono uppercase tracking-widest">
           v0.8.2-stable
         </div>
      </div>
    </div>
  );
};
