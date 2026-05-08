import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle2, Upload, Database, Layout } from 'lucide-react';
import { Workspace } from '../types';

interface FirstLaunchViewProps {
  onComplete: (workspace: Workspace) => void;
}

export const FirstLaunchView: React.FC<FirstLaunchViewProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [color, setColor] = useState('indigo');
  const [isUploading, setIsUploading] = useState(false);

  const colors = [
    { id: 'indigo', hex: '#4F46E5' },
    { id: 'teal', hex: '#2DD4BF' },
    { id: 'red', hex: '#F87171' },
    { id: 'amber', hex: '#FBBF24' },
    { id: 'green', hex: '#10B981' },
    { id: 'pink', hex: '#EC4899' },
  ];

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      onComplete({
        id: Math.random().toString(36).substr(2, 9),
        name: name || 'Dự án mới',
        color: color,
        status: 'active',
        size: '12MB',
        docCount: 1,
        lastActive: 'Vừa tạo'
      });
    }
  };

  const handleDropUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      handleNext();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-bg-base z-50 flex items-center justify-center p-6">
      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-md w-full text-center space-y-8"
          >
            <div className="relative">
              <div className="w-20 h-20 rounded-[2rem] bg-accent-blue mx-auto flex items-center justify-center shadow-2xl shadow-accent-blue/40 rotate-3">
                <Layout size={32} className="text-white" />
              </div>
              <Sparkles className="absolute top-0 right-1/4 text-accent-purple animate-pulse" />
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl font-bold text-text-primary tracking-tight">PM AI Tool</h1>
              <p className="text-text-secondary leading-relaxed text-lg">
                Hệ thống cô lập dữ liệu cho PM. Hãy thiết lập dự án đầu tiên của bạn để AI bắt đầu học ngữ cảnh.
              </p>
            </div>

            <div className="space-y-6">
              <button 
                onClick={handleNext}
                className="w-full bg-accent-blue hover:bg-accent-blue/90 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 group transition-all shadow-xl hover:scale-105"
              >
                Tạo Workspace Đầu Tiên <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ) : step === 2 ? (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-md w-full space-y-8 bg-bg-surface border border-white/5 p-8 rounded-[32px] shadow-3xl"
          >
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-text-primary">Thiết lập Dự án</h2>
              <p className="text-sm text-text-tertiary">Đặt tên và chọn màu sắc cho dự án của bạn.</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-text-tertiary ml-1 opacity-60">Tên dự án *</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mobile Banking App"
                  className="w-full bg-bg-base border border-white/10 rounded-2xl p-5 outline-none focus:border-accent-blue text-text-primary shadow-inner"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-text-tertiary ml-1 opacity-60">Màu định danh</label>
                <div className="flex justify-between px-1">
                  {colors.map(c => (
                    <button 
                      key={c.id}
                      onClick={() => setColor(c.id)}
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${
                        color === c.id ? 'ring-2 ring-white ring-offset-4 ring-offset-bg-surface scale-110 shadow-lg' : 'scale-90 opacity-40 hover:opacity-100 hover:scale-100'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    >
                      {color === c.id && <CheckCircle2 size={24} className="text-white" />}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleNext}
                disabled={!name}
                className="w-full bg-accent-blue hover:bg-accent-blue/90 disabled:bg-accent-blue/20 disabled:text-white/30 text-white font-bold py-4 rounded-2xl transition-all shadow-xl hover:scale-[1.02] active:scale-95 mt-4"
              >
                Tiếp tục
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-md w-full space-y-8 bg-bg-surface border border-white/5 p-8 rounded-[32px] shadow-3xl text-center"
          >
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-text-primary px-4">"Khai tâm" AI Ngữ cảnh</h2>
              <p className="text-sm text-text-tertiary">Kéo thả file Jira/Confluence đầu tiên để AI bắt đầu hiểu dự án.</p>
            </div>

            <div 
              onClick={handleDropUpload}
              className="h-64 rounded-3xl border-2 border-dashed border-white/10 bg-bg-base/50 hover:bg-white/5 flex flex-col items-center justify-center p-8 transition-all group cursor-pointer"
            >
              {isUploading ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 rounded-full border-4 border-accent-blue/20 border-t-accent-blue animate-spin" />
                  <span className="text-sm text-text-secondary font-medium animate-pulse">Đang thẩm thấu dữ liệu...</span>
                </div>
              ) : (
                <>
                  <div className="p-4 bg-accent-blue/10 rounded-2xl mb-4 group-hover:scale-110 group-hover:bg-accent-blue/20 transition-all">
                    <Upload size={40} className="text-accent-blue" />
                  </div>
                  <span className="text-base font-semibold text-text-secondary">Thả file Jira hoặc PDF tại đây</span>
                  <p className="text-[11px] text-text-tertiary mt-2">Đừng lo, bạn có thể thêm nhiều hơn sau khi khởi tạo.</p>
                </>
              )}
            </div>

            <div className="flex flex-col gap-4">
                <button 
                  onClick={handleNext}
                  className="text-text-tertiary hover:text-text-primary text-xs underline font-medium"
                >
                  Bỏ qua bước này, tôi sẽ nạp sau
                </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
