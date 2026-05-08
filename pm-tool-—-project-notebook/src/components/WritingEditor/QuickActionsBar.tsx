import React from 'react';
import { Sparkles, AlertTriangle } from 'lucide-react';
import { ToastType } from './Toast';

interface QuickActionsBarProps {
  onToast: (msg: string, type?: ToastType) => void;
  showWarning: boolean;
}

export const QuickActionsBar: React.FC<QuickActionsBarProps> = ({ onToast, showWarning }) => {
  const actions = [
    { label: 'Viết tiếp', primary: true, icon: Sparkles },
    { label: 'Rút gọn' },
    { label: 'Chi tiết hơn' },
    { label: '+ Acceptance criteria', onClick: () => onToast('Đã thêm Acceptance Criteria vào cuối editor') },
    { label: 'Dịch sang EN', onClick: () => onToast('Đang dịch sang tiếng Anh...', 'warning') },
    { label: 'Cải thiện văn phong' },
    { label: '···', isMore: true },
  ];

  return (
    <div className="flex flex-col shrink-0">
      {/* Warning Banner */}
      {showWarning && (
        <div className="bg-red-500/10 border-t border-red-500/30 px-4 py-2 flex items-center justify-between">
           <div className="flex items-center gap-2 text-[11px] text-[#FFAAAA]">
              <AlertTriangle size={14} className="text-[#F87171]" />
              <span>Context gần đầy. Xóa bớt sources hoặc bắt đầu session mới.</span>
           </div>
           <div className="flex items-center gap-4">
              <button className="text-[10px] font-bold text-text-tertiary hover:text-text-primary">Quản lý sources</button>
              <button className="text-[10px] font-bold text-accent-blue hover:underline">Session mới →</button>
           </div>
        </div>
      )}

      {/* Main Bar */}
      <div className="h-[40px] bg-bg-surface border-t border-border-subtle flex items-center px-4 gap-2 overflow-x-auto scrollbar-hide shrink-0">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={action.onClick || (() => onToast(`Đã thực hiện ${action.label}`))}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-bold transition-all whitespace-nowrap
              ${action.primary 
                ? 'bg-accent-purple text-white shadow-lg shadow-accent-purple/20 hover:scale-105 active:scale-95' 
                : 'border border-border-default text-text-secondary hover:text-text-primary hover:border-accent-purple hover:bg-accent-purple/5'
              }
            `}
          >
            {action.icon && <action.icon size={12} />}
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
};
