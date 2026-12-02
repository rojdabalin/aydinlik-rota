import React from 'react';
import { Map, MessageSquarePlus, Info } from 'lucide-react';
import { ActiveTab } from '../types';

interface BottomNavigationProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab,
  onSelectTab,
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-navy-950/95 backdrop-blur-xl border-t border-navy-850 px-4 py-2 flex items-center justify-around transition-all shadow-[0_-8px_25px_rgba(0,0,0,0.5)]">
      {/* 1. Harita Tab */}
      <button
        onClick={() => onSelectTab('map')}
        className={`flex flex-col items-center gap-1 py-1 px-4 rounded-2xl transition-all ${
          activeTab === 'map'
            ? 'text-cyan-400 font-bold scale-105'
            : 'text-slate-400 hover:text-slate-200 font-medium'
        }`}
      >
        <div
          className={`p-1.5 rounded-xl transition-all ${
            activeTab === 'map'
              ? 'bg-cyan-500/20 text-cyan-300 shadow-glow-cyan'
              : ''
          }`}
        >
          <Map className="w-5 h-5" />
        </div>
        <span className="text-[11px] tracking-tight">Harita</span>
      </button>

      {/* 2. Bildirim Yap Tab */}
      <button
        onClick={() => onSelectTab('report')}
        className={`flex flex-col items-center gap-1 py-1 px-4 rounded-2xl transition-all ${
          activeTab === 'report'
            ? 'text-cyan-400 font-bold scale-105'
            : 'text-slate-400 hover:text-slate-200 font-medium'
        }`}
      >
        <div
          className={`p-1.5 rounded-xl transition-all ${
            activeTab === 'report'
              ? 'bg-cyan-500/20 text-cyan-300 shadow-glow-cyan'
              : ''
          }`}
        >
          <MessageSquarePlus className="w-5 h-5" />
        </div>
        <span className="text-[11px] tracking-tight">Bildirim Yap</span>
      </button>

      {/* 3. Bilgi Tab */}
      <button
        onClick={() => onSelectTab('info')}
        className={`flex flex-col items-center gap-1 py-1 px-4 rounded-2xl transition-all ${
          activeTab === 'info'
            ? 'text-cyan-400 font-bold scale-105'
            : 'text-slate-400 hover:text-slate-200 font-medium'
        }`}
      >
        <div
          className={`p-1.5 rounded-xl transition-all ${
            activeTab === 'info'
              ? 'bg-cyan-500/20 text-cyan-300 shadow-glow-cyan'
              : ''
          }`}
        >
          <Info className="w-5 h-5" />
        </div>
        <span className="text-[11px] tracking-tight">Bilgi</span>
      </button>
    </nav>
  );
};

