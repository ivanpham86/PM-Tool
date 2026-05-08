import React, { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { SourcesPanel } from './components/SourcesPanel';
import { ChatPanel } from './components/ChatPanel';
import { SourceViewer } from './components/SourceViewer';
import { Topbar } from './components/Topbar';
import { Sidebar } from './components/Sidebar';
import { HomeView } from './components/HomeView';
import { ProjectSidebar } from './components/ProjectSidebar';
import { 
  MOCK_SOURCES, 
  MOCK_WORKSPACES, 
  MOCK_WRITING_TEMPLATES, 
  MOCK_AUDIO_RECORDINGS 
} from './mockData';
import { Source, Message, View, Workspace } from './types';

import { ImportPanel, ImportMode } from './components/ImportPanel';
import { WritingEditorView } from './components/WritingEditor/WritingEditorView';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [importMode, setImportMode] = useState<ImportMode>('notebook');
  const [isFirstLaunch, setIsFirstLaunch] = useState(false);
  const [workspaces, setWorkspaces] = useState<Workspace[]>(MOCK_WORKSPACES);
  const [activeWorkspace, setActiveWorkspace] = useState<Workspace | null>(null);
  const [openWorkspaces, setOpenWorkspaces] = useState<Workspace[]>([]);
  const [isSwappingContext, setIsSwappingContext] = useState(false);
  
  const [sources, setSources] = useState<Source[]>(MOCK_SOURCES);
  const [writingTemplates, setWritingTemplates] = useState<Source[]>(MOCK_WRITING_TEMPLATES);
  const [audioRecordings, setAudioRecordings] = useState<Source[]>(MOCK_AUDIO_RECORDINGS);

  const [activeSourceId, setActiveSourceId] = useState<string | null>(null);
  const [activeCitationIndex, setActiveCitationIndex] = useState<number | null>(null);
  
  // Handlers for Import Screen
  const handleRemoveSource = useCallback((id: string, mode: ImportMode) => {
    if (mode === 'notebook' || mode === 'sources') {
      setSources(prev => prev.filter(s => s.id !== id));
      if (activeSourceId === id) setActiveSourceId(null);
    } else if (mode === 'writing') {
      setWritingTemplates(prev => prev.filter(s => s.id !== id));
    } else if (mode === 'audio') {
      setAudioRecordings(prev => prev.filter(s => s.id !== id));
    }
  }, [activeSourceId]);

  const handleUpdateSource = useCallback((id: string) => {
    setSources(prev => prev.map(s => s.id === id ? { ...s, date: '05/05/2026', daysAgo: 0 } : s));
  }, []);

  const handleNewChat = useCallback(() => {
    setMessages([
      {
        id: 'greet-' + Date.now(),
        role: 'ai',
        content: 'Chào mừng! Tôi đã nạp xong bối cảnh Sprint 24. Bạn muốn tóm tắt ticket nào hay viết drafting cho PRD mới?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isGreeting: true
      }
    ]);
  }, []);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'greet',
      role: 'ai',
      content: 'Chào mừng! Tôi đã nạp xong bối cảnh Sprint 24. Bạn muốn tóm tắt ticket nào hay viết drafting cho PRD mới?',
      timestamp: '11:00 AM',
      isGreeting: true
    },
    {
      id: '1',
      role: 'ai',
      content: `Dựa trên 3 tài liệu liên quan trong workspace, lỗi SSO trên Safari 17 được mô tả tại ticket [1] với nguyên nhân chính là CORS policy mismatch trên auth domain.

Team đã thống nhất chọn **phương án B** (OAuth 2.0 với PKCE) trong cuộc họp Sprint Planning ngày 13/05 — phương án này tương thích ngược với hệ thống legacy. Implementation đang được @Trần Minh thực hiện trong [2], với deadline OAuth setup là 20/05.

**Đề xuất next steps:**
1. Add Safari 17 to the regression test matrix
2. Update CORS allowlist trên auth domain trước khi merge PRJ-145
3. Sync với DevOps về infra setup (đang là blocker) [3]`,
      timestamp: '11:20 AM',
      citations: [
        { index: 1, sourceId: 'f1' },
        { index: 2, sourceId: 'f2' },
        { index: 3, sourceId: 'f3' }
      ]
    }
  ]);



  const toggleSourceActive = useCallback((id: string) => {
    setSources(prev => prev.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s));
  }, []);

  const openSourceInViewer = useCallback((id: string, citIndex?: number) => {
    setActiveSourceId(id);
    if (citIndex !== undefined) {
      setActiveCitationIndex(citIndex);
    } else {
      setActiveCitationIndex(null);
    }
  }, []);



  const switchWorkspace = (ws: Workspace | null) => {
    if (ws?.id === activeWorkspace?.id && currentView !== 'home') {
      setCurrentView('notebook');
      return;
    }
    
    setIsSwappingContext(true);
    setTimeout(() => {
      setActiveWorkspace(ws);
      if (ws) {
        if (!openWorkspaces.find(o => o.id === ws.id)) {
          setOpenWorkspaces([...openWorkspaces, ws]);
        }
        setCurrentView('notebook');
      } else {
        setCurrentView('home');
      }
      setIsSwappingContext(false);
    }, 800);
  };

  const closeWorkspaceTab = (id: string) => {
    const updatedTabs = openWorkspaces.filter(w => w.id !== id);
    setOpenWorkspaces(updatedTabs);
    if (activeWorkspace?.id === id) {
      if (updatedTabs.length > 0) {
        switchWorkspace(updatedTabs[updatedTabs.length - 1]);
      } else {
        switchWorkspace(null);
      }
    }
  };

  const activeSource = sources.find(s => s.id === activeSourceId) || null;
  const isProjectView = ['notebook', 'writing', 'audio', 'import'].includes(currentView) && activeWorkspace;

  return (
    <div className="flex h-screen bg-[#08090C] text-text-primary overflow-hidden font-sans relative">


      {/* Context Swapping Loading Overlay */}
      <AnimatePresence>
        {isSwappingContext && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] bg-bg-base/80 backdrop-blur-md flex flex-col items-center justify-center pointer-events-auto"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-2 border-accent-blue/20 border-t-accent-blue animate-spin" />
                <Sparkles className="absolute inset-0 m-auto text-accent-blue animate-pulse" size={24} />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-medium text-text-primary">Swapping AI Context...</h3>
                <p className="text-sm text-text-tertiary">Loading workspace memory and settings</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>



      {/* Global Sidebar Navigation */}
      <Sidebar currentView={currentView} onViewChange={(v) => {
        if (v === 'home') switchWorkspace(null);
        else setCurrentView(v);
      }} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar with Tab System */}
        <Topbar 
          activeWorkspace={activeWorkspace} 
          currentView={currentView} 
          openWorkspaces={openWorkspaces}
          onSwitch={switchWorkspace}
          onClose={closeWorkspaceTab}
        />

        <div className="flex-1 flex overflow-hidden min-h-0">
          {/* Project-specific Sidebar when in a workspace */}
          {isProjectView && (
            <ProjectSidebar 
              currentView={currentView} 
              onViewChange={setCurrentView} 
              workspaceName={activeWorkspace?.name || ''} 
              onNewChat={handleNewChat}
            />
          )}

          <AnimatePresence mode="wait">
            {currentView === 'home' ? (
              <HomeView 
                key="home" 
                workspaces={workspaces} 
                onSelectWorkspace={switchWorkspace} 
                onAddWorkspace={() => setIsFirstLaunch(true)}
              />
            ) : isProjectView ? (
              <React.Fragment key="project-view">
                {['notebook', 'audio'].includes(currentView) && (
                  <SourcesPanel 
                    sources={sources} 
                    activeSourceId={activeSourceId}
                    onToggle={toggleSourceActive}
                    onSelect={openSourceInViewer}
                    onViewChange={(v) => setCurrentView(v)}
                  />
                )}
                
                <section className="flex-1 flex flex-col bg-[#0A0C10] overflow-hidden border-l border-white/5">
                  <div className="flex-1 flex overflow-hidden">
                    {currentView === 'import' ? (
                      <ImportPanel 
                        mode={importMode}
                        onModeChange={setImportMode}
                        sources={sources}
                        writingTemplates={writingTemplates}
                        audioRecordings={audioRecordings}
                        onRemove={handleRemoveSource}
                        onUpdate={handleUpdateSource}
                        workspaceName={activeWorkspace?.name}
                      />
                    ) : currentView === 'writing' ? (
                      <WritingEditorView workspaceName={activeWorkspace?.name || ''} />
                    ) : (
                      <>
                        <ChatPanel 
                          messages={messages} 
                          onCitationClick={(id, index) => openSourceInViewer(id, index)} 
                          activeCitationIndex={activeCitationIndex}
                          onNewChat={handleNewChat}
                        />
                        <SourceViewer 
                          source={activeSource} 
                          onClose={() => {
                            setActiveSourceId(null);
                            setActiveCitationIndex(null);
                          }} 
                          activeCitationIndex={activeCitationIndex}
                          onCitationChange={setActiveCitationIndex}
                          availableCitations={messages.find(m => m.citations?.some(c => c.sourceId === activeSourceId))?.citations || []}
                        />
                      </>
                    )}
                  </div>
                </section>
              </React.Fragment>
            ) : (
              <div key="other-view" className="flex-1 flex items-center justify-center text-text-tertiary">
                <div className="text-center space-y-4">
                  <div className="text-4xl">🚧</div>
                  <h2 className="text-xl font-bold text-text-primary capitalize">{currentView.replace('-', ' ')} View coming soon</h2>
                  <p className="max-w-xs text-sm">We are working on perfecting this AI capability for your PM workflow.</p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

