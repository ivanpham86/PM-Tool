import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  FileText, 
  Download, 
  Bold, 
  Italic, 
  Underline, 
  Strikethrough, 
  Heading1, 
  Heading2, 
  Heading3, 
  List, 
  ListOrdered, 
  Square, 
  Minus, 
  Code,
  MoreHorizontal,
  ChevronDown,
  ChevronRight,
  FileCode,
  FileText as FileIcon,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ToastType } from './Toast';

interface WritingFilesPanelProps {
  isExpanded: boolean;
  onClose: () => void;
  activeSession?: any;
  onToast: (msg: string, type?: ToastType) => void;
  onUpdateHasContent: (has: boolean) => void;
}

export const WritingFilesPanel: React.FC<WritingFilesPanelProps> = ({
  isExpanded,
  onClose,
  activeSession,
  onToast,
  onUpdateHasContent
}) => {
  const [listWidth, setListWidth] = useState(220);
  const [isResizing, setIsResizing] = useState(false);
  const [activeFileId, setActiveFileId] = useState('f1');
  const [content, setContent] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  
  const flViewerBodyRef = useRef<HTMLDivElement>(null);

  const files = [
    { id: 'f1', name: 'PRD SSO.docx', type: 'docx', size: '24 KB', date: '2m ago' },
    { id: 'f2', name: 'PKCE notes.md', type: 'md', size: '12 KB', date: '5m ago' },
    { id: 'f3', name: 'Architecture.pdf', type: 'pdf', size: '1.2 MB', date: '1h ago' },
  ];

  useEffect(() => {
    if (activeFileId === 'f1') {
      setContent(MOCK_PRD_CONTENT);
    } else if (activeFileId === 'f2') {
      setContent(MOCK_NOTES_CONTENT);
    } else {
      setContent('');
    }
  }, [activeFileId]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsResizing(true);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      const newWidth = Math.min(340, Math.max(160, e.clientX - 180)); // 180 is left session panel
      setListWidth(newWidth);
    };

    const handleMouseUp = () => {
      if (isResizing) {
        setIsResizing(false);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    };

    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const streamContent = () => {
    setIsStreaming(true);
    const textToStream = "Người dùng hiện phải đăng nhập riêng lẻ vào từng sản phẩm PM Tool. Điều này gây friction đáng kể (trung bình 3 lần/ngày) và không đồng bộ với Active Directory nội bộ. Khi có sự cố bảo mật, revoke access phải làm thủ công trên từng hệ thống.";
    
    const parts = content.split('[AI inline suggestion bubble]');
    if (parts.length < 2) {
       setIsStreaming(false);
       return;
    }

    let i = 0;
    const interval = setInterval(() => {
      setContent(parts[0] + textToStream.slice(0, i) + (i < textToStream.length ? '┃' : '') + parts[1]);
      i += 3;
      if (i >= textToStream.length + 3) {
        clearInterval(interval);
        setContent(parts[0] + textToStream + parts[1]);
        setIsStreaming(false);
      }
    }, 40);
  };

  const handleDownload = () => {
    setIsDownloading(true);
    onToast('Đang chuẩn bị file để tải về...', 'warning');
    setTimeout(() => {
      setIsDownloading(false);
      onToast('✓ Đã tải file thành công');
    }, 1500);
  };

  return (
    <motion.div 
      initial={false}
      animate={{ width: isExpanded ? 560 : 0 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className={`bg-bg-surface border-left border-border-subtle flex flex-col shrink-0 relative overflow-hidden`}
    >
      <div className="w-[560px] h-full flex flex-col">
        {/* Files Header */}
        <div className="h-[44px] flex items-center justify-between px-6 border-bottom border-border-subtle shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-text-primary">FILES ĐÃ TẠO</span>
            <span className="bg-accent-purple text-white text-[10px] px-1.5 py-0.5 rounded-full font-mono">{files.length}</span>
          </div>
          <button onClick={onClose} className="p-1.5 text-text-tertiary hover:text-text-primary hover:bg-white/5 rounded transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Panel Body: List + Resize + Viewer */}
        <div className="flex-1 flex overflow-hidden">
          {/* File List */}
          <div 
            id="flList"
            className="flex flex-col bg-bg-surface/30 shrink-0 overflow-y-auto p-1.5"
            style={{ width: listWidth }}
          >
            <div className="relative mb-2 px-1.5">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" size={12} />
               <input 
                 className="w-full bg-white/5 border border-border-subtle rounded-md pl-7 pr-2 py-1.5 text-[11px] outline-none placeholder:text-text-tertiary focus:border-accent-purple/30 transition-all"
                 placeholder="Tìm file..."
               />
            </div>
            
            <div className="space-y-0.5">
              {files.map(file => (
                <button
                  key={file.id}
                  onClick={() => setActiveFileId(file.id)}
                  className={`w-full text-left px-2 py-2 rounded-md transition-all group ${
                    activeFileId === file.id ? 'bg-accent-purple/10 text-text-primary' : 'hover:bg-white/5 text-text-secondary'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div className={`mt-0.5 ${activeFileId === file.id ? 'text-accent-purple' : 'text-text-tertiary'}`}>
                      {file.type === 'md' ? <FileCode size={14} /> : <FileIcon size={14} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[12px] font-medium truncate">{file.name}</div>
                      <div className="flex items-center gap-2 text-[10px] text-text-tertiary mt-0.5 opacity-60">
                        <span>{file.size}</span>
                        <span>·</span>
                        <span className="truncate">{file.date}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Drag Handle */}
          <div 
            id="dragHandle"
            onMouseDown={handleMouseDown}
            className={`w-[6px] flex-shrink-0 cursor-col-resize transition-all relative z-10 ${
              isResizing ? 'bg-accent-purple' : 'bg-border-subtle hover:bg-accent-purple/50'
            }`}
          />

          {/* File Viewer */}
          <div className="flex-1 flex flex-col min-w-0 bg-bg-base overflow-hidden">
            {/* Viewer Header Area (Tabs & Actions) */}
            <div className="h-[40px] px-4 flex items-center justify-between border-bottom border-border-subtle shrink-0">
              <div className="flex items-center gap-1">
                 <FormatTab label=".docx" active={true} />
                 <FormatTab label=".pdf" />
                 <FormatTab label=".md" />
              </div>
              <button 
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold text-accent-blue hover:underline disabled:opacity-50"
              >
                {isDownloading ? <div className="w-3 h-3 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" /> : <Download size={14} />}
                {isDownloading ? 'Đang chuẩn bị...' : 'Tải về'}
              </button>
            </div>

            <div 
              ref={flViewerBodyRef}
              className="flex-1 overflow-y-auto scrollbar-hide py-8 px-9"
            >
              <div className="w-full">
                {content ? (
                  <div className="prose prose-invert max-w-none text-text-secondary text-[13px] leading-[1.75]">
                    {content.split('\n\n').map((block, idx) => {
                      if (block.includes('[AI inline suggestion bubble]')) {
                        return (
                          <div key={idx} className="relative py-4 my-2">
                             <div className="bg-bg-elevated border border-accent-purple/30 rounded-lg p-3.5 flex items-center justify-between group">
                                <div className="flex items-center gap-2 text-[12px] text-text-secondary">
                                  <span className="text-accent-purple text-[14px]">✦</span>
                                  <span>AI có thể tiếp tục viết.</span>
                                </div>
                                <button 
                                  disabled={isStreaming}
                                  onClick={streamContent}
                                  className="bg-accent-purple text-white text-[10px] font-bold px-3 py-1.5 rounded hover:bg-accent-purple/80 transition-colors shadow-lg shadow-accent-purple/20"
                                >
                                 {isStreaming ? '...' : 'Viết tiếp'}
                                </button>
                             </div>
                          </div>
                        );
                      }
                      
                      if (block.startsWith('# ')) return <h1 key={idx} className="text-[20px] font-bold text-text-primary mt-6 mb-4">{block.slice(2)}</h1>;
                      if (block.startsWith('## ')) return <h2 key={idx} className="text-[15px] font-bold text-text-primary mt-6 mb-4 uppercase tracking-wider opacity-60">{block.slice(3)}</h2>;
                      if (block.startsWith('• ')) return (
                        <ul key={idx} className="list-disc ml-4 space-y-1 my-2">
                          {block.split('\n').map((li, liIdx) => <li key={liIdx}>{li.slice(2)}</li>)}
                        </ul>
                      );
                      
                      const isStreamingBlock = block.includes('┃');
                      
                      return (
                        <p key={idx} className={`mb-4 ${isStreamingBlock ? 'bg-accent-purple/5 p-1 rounded' : ''}`}>
                          {block.split('**').map((part, pIdx) => pIdx % 2 === 1 ? <b key={pIdx} className="text-text-primary">{part}</b> : part)}
                        </p>
                      );
                    })}
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-text-tertiary text-[11px] italic py-20">
                    Chọn một file để xem nội dung
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const FormatTab: React.FC<{ label: string, active?: boolean }> = ({ label, active }) => (
  <button className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all ${
    active ? 'bg-white/10 text-text-primary' : 'text-text-tertiary hover:bg-white/5'
  }`}>
    {label}
  </button>
);

const MOCK_PRD_CONTENT = `# PRD: Tính năng Đăng nhập Single Sign-On (SSO)

## 1. Tổng quan
Tính năng SSO cho phép người dùng đăng nhập một lần và truy cập tất cả sản phẩm PM Tool mà không cần xác thực lại. Mục tiêu giảm friction và đồng bộ identity với hệ thống IT nội bộ.

**Owner:** @Linh (PM)        **Tech lead:** @Trần Minh
**Sprint mục tiêu:** Sprint 24–25 (14/05 – 11/06/2026)

## 2. Vấn đề cần giải quyết
[AI inline suggestion bubble]

## 3. Mục tiêu
• Giảm friction đăng nhập (hiện phải login 3 lần/ngày)
• Đồng bộ identity với Active Directory nội bộ
• Tăng bảo mật qua centralized authentication`;

const MOCK_NOTES_CONTENT = `# PKCE notes
OAuth 2.0 PKCE (Proof Key for Code Exchange) is necessary for native and SPAs.

Key steps:
1. Generate code_verifier
2. Derive code_challenge
3. Auth request with code_challenge
4. Token request with code_verifier`;
