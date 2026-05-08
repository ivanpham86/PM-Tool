import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning';

interface ToastProps {
  message: string;
  type: ToastType;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onDismiss }) => {
  const icons = {
    success: <CheckCircle size={16} className="text-teal-400" />,
    error: <XCircle size={16} className="text-red-400" />,
    warning: <AlertCircle size={16} className="text-amber-400" />,
  };

  const borders = {
    success: 'border-l-teal-400',
    error: 'border-l-red-400',
    warning: 'border-l-amber-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.9 }}
      className={`
        pointer-events-auto h-12 bg-bg-elevated border border-border-default border-l-[3px] rounded-lg shadow-2xl flex items-center px-4 gap-3 min-w-[280px]
        ${borders[type]}
      `}
    >
      {icons[type]}
      <span className="text-[12px] text-text-primary flex-1">{message}</span>
      <button 
        onClick={onDismiss}
        className="text-text-tertiary hover:text-text-primary p-1 rounded transition-colors"
      >
        <X size={14} />
      </button>
    </motion.div>
  );
};
