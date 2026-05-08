import React from 'react';
import { Home, Settings, User, UploadCloud } from 'lucide-react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const items = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'import', icon: UploadCloud, label: 'Import' },
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'account', icon: User, label: 'Account' },
  ];

  return (
    <aside className="w-[56px] bg-[#0A0C10] border-r border-white/5 flex flex-col items-center py-6 shrink-0 relative z-50">
      <div 
        onClick={() => onViewChange('home')}
        className="w-10 h-10 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center font-black text-accent-blue mb-8 cursor-pointer hover:scale-105 transition-all shadow-lg shadow-accent-blue/5"
      >
        P
      </div>

      <nav className="flex flex-col gap-6">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            title={item.label}
            className={`p-2 rounded-xl transition-all ${
              currentView === item.id || (item.id === 'home' && (currentView === 'notebook' || currentView === 'writing' || currentView === 'audio' || currentView === 'import'))
                ? 'text-accent-blue shadow-[0_0_15px_rgba(59,130,246,0.2)] bg-accent-blue/5' 
                : 'text-text-tertiary hover:text-text-primary hover:bg-white/5'
            }`}
          >
            <item.icon size={22} strokeWidth={1.5} />
          </button>
        ))}
      </nav>

      <div className="mt-auto">
        <div className="w-8 h-8 rounded-full border border-white/10 bg-gradient-to-tr from-accent-blue/20 to-accent-purple/20 cursor-pointer hover:scale-105 transition-transform" />
      </div>
    </aside>
  );
};
