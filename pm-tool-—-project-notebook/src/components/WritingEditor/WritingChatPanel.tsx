import React, { useState, useEffect, useRef } from 'react';
import { 
  Maximize2, 
  ChevronRight, 
  Send, 
  Paperclip, 
  Copy, 
  Bookmark, 
  ExternalLink,
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ToastType } from './Toast';

interface WritingChatPanelProps {
  isFilesPanelExpanded: boolean;
  toggleFilesPanel: () => void;
  activeSession?: any;
  onToast: (msg: string, type?: ToastType) => void;
}

export const WritingChatPanel: React.FC<WritingChatPanelProps> = ({
  isFilesPanelExpanded,
  toggleFilesPanel,
  activeSession,
  onToast
}) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Mock file count
  const fileCount = activeSession?.id === 's1' ? 2 : 0;

  useEffect(() => {
    if (activeSession?.id === 's1') {
      setMessages(MOCK_CHAT_S1);
      // Auto-stream the last message if needed
      setTimeout(() => {
         setIsTyping(true);
         setTimeout(() => {
            setIsTyping(false);
         }, 1500);
      }, 800);
    } else {
      setMessages([]);
    }
  }, [activeSession?.id]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = { role: 'user', content: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const aiMsg = { 
        role: 'ai', 
        content: "Dựa trên context từ workspace, mình khuyến nghị bạn nên chọn SAML 2.0 cho PM Tool nếu công ty đã có Identity Provider sẵn." 
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 2000);
  };

  return (
    <div className="flex-1 flex flex-col bg-bg-base relative overflow-hidden">
        {/* Chat Header */}
        <div className="h-[44px] flex items-center justify-between px-4 border-bottom border-border-subtle shrink-0 bg-bg-base/50 backdrop-blur-md z-10">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-text-tertiary uppercase tracking-[0.15em] opacity-40">AI READY</span>
            <div className="flex items-center gap-1.5 mt-0.5">
               <span className="text-accent-purple text-[10px]">✦</span>
               <span className="text-[10px] text-accent-purple font-bold">Qwen3.5 9B</span>
            </div>
          </div>
          
          <button 
            onClick={toggleFilesPanel}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[11px] font-bold transition-all
              ${isFilesPanelExpanded 
                ? 'bg-accent-purple/10 border-accent-purple/40 text-accent-purple' 
                : 'border-border-default text-text-secondary hover:bg-white/5'
              }
            `}
          >
            <span>📄 Files</span>
            <span className={`
              inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] font-mono
              ${isFilesPanelExpanded ? 'bg-accent-purple text-white' : 'bg-white/10 text-text-tertiary'}
            `}>
              {fileCount}
            </span>
          </button>
        </div>

        {/* Chat Content */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-8 space-y-8 scrollbar-hide">
          <div className="max-w-[720px] mx-auto w-full space-y-8">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in fade-in duration-700">
                 <div className="text-[24px] text-accent-purple opacity-30 mb-5">✦</div>
                 <h4 className="text-[15px] font-bold text-text-primary mb-3">AI Studio đã kết nối</h4>
                 <p className="text-[12px] text-text-tertiary mb-10 leading-relaxed max-w-[280px]">Hỏi bất cứ điều gì — không cần tài liệu workspace.</p>
                 
                 <div className="flex flex-col gap-3 w-full max-w-[320px]">
                   <ChatSuggestion onClick={() => setInputValue("Giải thích OAuth 2.0 PKCE flow")} label="Giải thích OAuth 2.0 PKCE PKCE" />
                   <ChatSuggestion onClick={() => setInputValue("Viết PRD cho tính năng SSO")} label="Viết PRD cho tính năng SSO" />
                   <ChatSuggestion onClick={() => setInputValue("So sánh SAML vs OAuth 2.0")} label="So sánh SAML vs OAuth 2.0" />
                 </div>
              </div>
            ) : (
              <>
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`relative max-w-[85%] group ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                      {msg.role === 'ai' && (
                         <span className="absolute -left-6 top-1.5 text-accent-purple text-[15px]">✦</span>
                      )}
                      
                      <div className={`
                        p-4 rounded-2xl text-[13px] leading-[1.65] shadow-sm
                        ${msg.role === 'user' 
                          ? 'bg-bg-elevated text-text-primary rounded-br-[4px]' 
                          : 'bg-bg-surface border border-border-subtle border-l-[3px] border-l-accent-purple text-text-secondary rounded-tl-[4px]'
                        }
                      `}>
                        {msg.content.split('\n').map((line, lIdx) => (
                          <div key={lIdx} className={line.trim() ? (lIdx > 0 ? 'mt-2' : '') : 'h-2'}>
                            {line}
                          </div>
                        ))}
                      </div>

                      {msg.role === 'ai' && (
                        <div className="flex items-center gap-4 mt-3 px-1">
                          <ActionButton icon={ExternalLink} label="Mở trong Editor" color="text-accent-blue" onClick={() => onToast('Đã thêm text vào editor')} />
                          <ActionButton icon={Copy} label="Copy" onClick={() => onToast('✓ Đã copy')} />
                          <ActionButton icon={Bookmark} label="Lưu" onClick={() => onToast('Đã lưu vào Notebook')} />
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                     <div className="bg-bg-surface border border-border-subtle p-4 rounded-2xl rounded-tl-[4px] border-l-[3px] border-l-accent-purple flex gap-1.5">
                       <div className="w-1.5 h-1.5 bg-accent-purple rounded-full animate-bounce [animation-delay:-0.3s]" />
                       <div className="w-1.5 h-1.5 bg-accent-purple rounded-full animate-bounce [animation-delay:-0.15s]" />
                       <div className="w-1.5 h-1.5 bg-accent-purple rounded-full animate-bounce" />
                     </div>
                  </div>
                )}

                {messages.length > 1 && !isTyping && (
                   <div className="pt-6 border-t border-border-subtle/30 space-y-4">
                      <div className="text-[11px] font-bold text-text-tertiary uppercase tracking-wider opacity-40">Gợi ý tiếp theo:</div>
                      <div className="flex flex-wrap gap-3">
                         <FollowUpButton label="So sánh PKCE với Implicit flow?" onClick={() => setInputValue("So sánh PKCE với Implicit flow?")} />
                         <FollowUpButton label="Cách implement trong Electron?" onClick={() => setInputValue("Cách implement trong Electron?")} />
                      </div>
                   </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Chat Input */}
        <div className="p-6 pt-2 shrink-0 flex justify-center">
          <form 
            onSubmit={handleSubmit}
            className={`
              w-full max-w-[720px] bg-bg-elevated border rounded-2xl p-3 transition-all group-within:ring-2 group-within:ring-accent-blue/10
              ${inputValue ? 'border-accent-blue/40 shadow-xl shadow-accent-blue/5' : 'border-border-default'}
            `}
          >
            <textarea 
              className="w-full bg-transparent border-none outline-none text-[13px] text-text-primary placeholder:text-text-tertiary resize-none h-[52px] px-3 py-2 scrollbar-hide"
              placeholder="Hỏi AI bất cứ điều gì..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
            />
            <div className="flex items-center justify-between mt-2 px-1">
               <button type="button" className="p-2 text-text-tertiary hover:text-text-primary hover:bg-white/5 rounded-xl transition-all">
                 <Paperclip size={18} />
               </button>
               <button 
                 type="submit"
                 disabled={!inputValue || isTyping}
                 className={`
                   p-2 rounded-xl transition-all
                   ${inputValue 
                     ? 'bg-accent-blue text-white shadow-lg shadow-accent-blue/20 rotate-0 scale-110' 
                     : 'text-text-tertiary bg-white/5 opacity-40'
                   }
                   ${isTyping ? 'bg-red-500/20 text-red-400' : ''}
                 `}
               >
                 {isTyping ? <div className="w-4 h-4 bg-red-400 rounded-sm" /> : <Send size={18} className={inputValue ? 'translate-x-0.5 -translate-y-0.5' : 'opacity-40'} />}
               </button>
            </div>
          </form>
        </div>
    </div>
  );
};

const ChatSuggestion: React.FC<{ label: string, onClick: () => void }> = ({ label, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full text-left px-3 py-2.5 bg-bg-elevated border border-border-subtle rounded-xl text-[11px] text-text-secondary hover:text-text-primary hover:border-accent-purple hover:bg-accent-purple/5 transition-all truncate"
  >
    {label}
  </button>
);

const FollowUpButton: React.FC<{ label: string, onClick: () => void }> = ({ label, onClick }) => (
  <button 
    onClick={onClick}
    className="text-[11px] bg-bg-elevated border border-border-subtle px-3 py-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:border-accent-blue transition-all whitespace-nowrap"
  >
    {label}
  </button>
);

const ActionButton: React.FC<{ icon: any, label: string, color?: string, onClick: () => void }> = ({ icon: Icon, label, color = "text-text-tertiary", onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-1.5 ${color} hover:text-text-primary transition-colors`}
  >
    <Icon size={12} />
    <span className="text-[10px] font-bold">{label}</span>
  </button>
);

const MOCK_CHAT_S1 = [
  {
    role: 'user',
    content: 'Giải thích OAuth 2.0 PKCE flow, dùng ví dụ thực tế'
  },
  {
    role: 'ai',
    content: `PKCE (Proof Key for Code Exchange) là extension bảo mật của OAuth 2.0 cho public clients không thể giữ client_secret an toàn.

Flow:
1. App tạo code_verifier (random 43–128 ký tự)
2. Hash thành code_challenge (SHA-256)
3. Gửi code_challenge trong auth request
4. Server trả authorization code
5. App gửi code + code_verifier để lấy token
6. Server verify: SHA-256(verifier) == challenge`
  },
  {
    role: 'user',
    content: 'Mình nên dùng OAuth hay SAML cho PM Tool?'
  },
  {
    role: 'ai',
    content: `Dựa trên PRD-SSO-v2.pdf trong session, team đang hướng đến Active Directory nội bộ.

Khuyến nghị SAML 2.0 nếu AD đã có IdP (Azure AD, Okta).
OAuth 2.0 + PKCE nếu cần mobile/web clients tương lai.

Phương án B trong PRD (OAuth 2.0 PKCE) phù hợp hơn vì PM Tool có cả Electron lẫn kế hoạch web app.`
  }
];
