import React, { useState } from 'react';
import { Settings, ChevronDown, Share, Download, PenLine } from 'lucide-react';
import { ToastType } from './Toast';

interface WritingTopBarProps {
  workspaceName: string;
  activeSessionTitle: string;
  onToast: (msg: string, type?: ToastType) => void;
}

export const WritingTopBar: React.FC<WritingTopBarProps> = ({ 
  workspaceName, 
  activeSessionTitle,
  onToast 
}) => {
  const [sessionTitle, setSessionTitle] = useState(activeSessionTitle);
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  return (
    <header className="h-[36px] bg-bg-surface border-bottom border-border-subtle flex items-center justify-between px-4 shrink-0 z-20">
      <div className="flex items-center gap-2 text-[12px]">
        <span className="text-text-tertiary">{workspaceName}</span>
        <span className="text-text-tertiary">/</span>
        <div className="flex items-center gap-1.5 text-text-secondary font-medium">
          <PenLine size={12} className="text-accent-blue" />
          <span>Writing Editor</span>
        </div>
        <span className="text-text-tertiary">·</span>
        {isEditingTitle ? (
          <input 
            autoFocus
            className="bg-transparent border-none outline-none text-text-primary w-48 font-medium"
            value={activeSessionTitle}
            onBlur={() => setIsEditingTitle(false)}
            onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
            readOnly
          />
        ) : (
          <span 
            className="text-text-primary font-medium hover:bg-white/5 px-1 rounded cursor-text"
            onClick={() => setIsEditingTitle(true)}
          >
            {activeSessionTitle}
          </span>
        )}
        <span className="text-text-tertiary">·</span>
        <span className="text-text-tertiary opacity-60 italic">Auto-saved 2m ago</span>
      </div>

      <div className="flex items-center gap-1">
        <Dropdown 
          label="Template" 
          items={[
            { label: 'Không dùng template', active: true },
            { type: 'divider' },
            { label: 'PRD (Product Requirements)' },
            { label: 'BRD (Business Requirements)' },
            { label: 'User Story' },
            { label: 'Meeting Notes' },
            { label: 'Sprint Retrospective' },
            { label: 'Tech Spec' },
            { label: 'Email' },
            { label: 'Release Note' },
            { type: 'divider' },
            { label: '+ Thêm template của bạn...', highlight: true },
          ]}
          onItemClick={(item) => onToast(`Template ${item.label} đã chọn`)}
        />
        <Dropdown 
          label="Export" 
          items={[
            { label: 'Export as .docx' },
            { label: 'Export as .pdf' },
            { label: 'Export as .md' },
            { type: 'divider' },
            { label: 'Copy all as Markdown' },
            { label: 'Copy all as Plain text' },
          ]}
          onItemClick={(item) => onToast(`Đang export ${item.label.split(' ').pop()}...`)}
        />
        <Dropdown 
          label="Push to" 
          items={[
            { label: '📋 Copy for Confluence' },
            { label: '🎫 Copy for Jira description' },
          ]}
          onItemClick={(item) => onToast(`Đã copy định dạng ${item.label.split(' ').pop()} vào clipboard ✓`)}
        />
        <button className="p-1.5 text-text-tertiary hover:text-text-primary hover:bg-white/5 rounded transition-colors">
          <Settings size={14} />
        </button>
      </div>
    </header>
  );
};

const Dropdown: React.FC<{ 
  label: string; 
  items: any[]; 
  onItemClick: (item: any) => void 
}> = ({ label, items, onItemClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium transition-colors ${
          isOpen ? 'bg-white/10 text-text-primary' : 'text-text-tertiary hover:bg-white/5'
        }`}
      >
        {label}
        <ChevronDown size={12} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-48 bg-bg-elevated border border-border-default rounded-md shadow-xl z-40 py-1 overflow-hidden animate-in fade-in slide-in-from-top-1">
            {items.map((item, idx) => (
              item.type === 'divider' ? (
                <div key={idx} className="h-[1px] bg-border-subtle my-1" />
              ) : (
                <button
                  key={idx}
                  onClick={() => {
                    onItemClick(item);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-[11px] transition-colors ${
                    item.active ? 'bg-bg-selected text-text-primary font-bold' : 'text-text-secondary hover:bg-bg-hover'
                  } ${item.highlight ? 'text-accent-blue' : ''}`}
                >
                  {item.label}
                </button>
              )
            ))}
          </div>
        </>
      )}
    </div>
  );
};
