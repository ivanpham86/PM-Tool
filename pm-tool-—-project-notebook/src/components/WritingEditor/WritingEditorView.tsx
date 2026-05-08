import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  History, 
  Plus, 
  MoreHorizontal, 
  X, 
  FileText, 
  Settings, 
  ChevronDown, 
  Share, 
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
  Sparkles,
  Search,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Copy,
  Bookmark,
  Send,
  Paperclip,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WritingTopBar } from './WritingTopBar';
import { WritingSessionsPanel } from './WritingSessionsPanel';
import { WritingChatPanel } from './WritingChatPanel';
import { WritingFilesPanel } from './WritingFilesPanel';
import { QuickActionsBar } from './QuickActionsBar';
import { Toast, ToastType } from './Toast';

export const WritingEditorView: React.FC<{ workspaceName: string }> = ({ workspaceName }) => {
  const [sessions, setSessions] = useState([
    { id: 's1', title: 'Brainstorm SSO options', active: true, meta: 'hôm nay · 8 turns', hasContent: true },
    { id: 's2', title: 'Phân tích UI Figma', active: false, meta: 'hôm qua · 12 turns', hasContent: false },
    { id: 's3', title: 'Draft email sprint review', active: false, meta: '2 ngày trước · 5 turns', hasContent: false },
    { id: 's4', title: 'Tìm hiểu OAuth 2.0 PKCE', active: false, meta: '3 ngày trước · 3 turns', hasContent: false },
  ]);

  const [sources, setSources] = useState([
    { id: 'src1', name: 'PRJ-145 · Auth flow spec', type: 'jira', color: '#378ADD' },
    { id: 'src2', name: 'PRD-SSO-v2.pdf', type: 'pdf', color: '#EF9F27' },
    { id: 'src3', name: 'figma-sso-flow.png', type: 'image', color: '#7F77DD' },
  ]);

  const [activeSessionId, setActiveSessionId] = useState('s1');
  const [isFilesPanelExpanded, setIsFilesPanelExpanded] = useState(false);
  const [toasts, setToasts] = useState<{ id: number, message: string, type: ToastType }[]>([]);
  const [contextUsage, setContextUsage] = useState(52); 

  const addToast = (message: string, type: ToastType = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleSessionSwitch = (id: string) => {
    setActiveSessionId(id);
    setSessions(prev => prev.map(s => ({ ...s, active: s.id === id })));
  };

  const handleNewSession = () => {
    const newSession = {
      id: `new-${Date.now()}`,
      title: 'New chat',
      active: true,
      meta: 'vừa xong · 0 turns',
      hasContent: false
    };
    setSessions(prev => [newSession, ...prev.map(s => ({ ...s, active: false }))]);
    setActiveSessionId(newSession.id);
  };

  const handleDeleteSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
    if (activeSessionId === id && sessions.length > 1) {
      handleSessionSwitch(sessions[0].id === id ? sessions[1].id : sessions[0].id);
    }
    addToast('Đã xóa session', 'success');
  };

  const activeSession = sessions.find(s => s.id === activeSessionId);

  return (
    <div className="flex-1 flex flex-col bg-bg-base h-full relative overflow-hidden text-text-primary">
      <WritingTopBar 
        workspaceName={workspaceName} 
        activeSessionTitle={activeSession?.title || 'New Session'} 
        onToast={addToast}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Panel 1: SESSIONS (180px fixed) */}
        <WritingSessionsPanel 
          sessions={sessions}
          onSessionClick={handleSessionSwitch}
          onNewSession={handleNewSession}
          onDeleteSession={handleDeleteSession}
          sources={sources}
          onRemoveSource={(id) => {
            setSources(prev => prev.filter(s => s.id !== id));
            addToast('Đã xóa source', 'success');
          }}
          contextUsage={contextUsage}
        />

        {/* Panel 2: AI CHAT (flex-1) */}
        <WritingChatPanel 
          isFilesPanelExpanded={isFilesPanelExpanded}
          toggleFilesPanel={() => setIsFilesPanelExpanded(!isFilesPanelExpanded)}
          activeSession={activeSession}
          onToast={addToast}
        />

        {/* Panel 3: FILES PANEL (collapsed default, expandable to 560px) */}
        <WritingFilesPanel 
          isExpanded={isFilesPanelExpanded}
          onClose={() => setIsFilesPanelExpanded(false)}
          activeSession={activeSession}
          onToast={addToast}
          onUpdateHasContent={(has) => {
            setSessions(prev => prev.map(s => s.id === activeSessionId ? { ...s, hasContent: has } : s));
          }}
        />
      </div>

      {/* Quick Actions Bar */}
      {activeSession?.hasContent && !isFilesPanelExpanded && (
        <QuickActionsBar 
          onToast={addToast} 
          showWarning={contextUsage > 90}
        />
      )}

      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <Toast key={toast.id} message={toast.message} type={toast.type} onDismiss={() => {
               setToasts(prev => prev.filter(t => t.id !== toast.id));
            }} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
