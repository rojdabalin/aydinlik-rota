import React from 'react';
import {
  Lightbulb,
  Store,
  Navigation,
  LifeBuoy,
  AlertTriangle,
  ShieldAlert,
} from 'lucide-react';

interface LayerControlsProps {
  showStreetLayer: boolean;
  setShowStreetLayer: (show: boolean | ((prev: boolean) => boolean)) => void;
  showBusinessLayer: boolean;
  setShowBusinessLayer: (show: boolean | ((prev: boolean) => boolean)) => void;
  showHelpPointsLayer: boolean;
  setShowHelpPointsLayer: (show: boolean | ((prev: boolean) => boolean)) => void;
  showWarningsLayer: boolean;
  setShowWarningsLayer: (show: boolean | ((prev: boolean) => boolean)) => void;
  onOpenHelpPoints: () => void;
  onLocateUser: () => void;
  isLocating: boolean;
}

export const LayerControls: React.FC<LayerControlsProps> = ({
  showStreetLayer,
  setShowStreetLayer,
  showBusinessLayer,
  setShowBusinessLayer,
  showHelpPointsLayer,
  setShowHelpPointsLayer,
  showWarningsLayer,
  setShowWarningsLayer,
  onOpenHelpPoints,
  onLocateUser,
  isLocating,
}) => {
  return (
    <div className="absolute top-14 right-3 z-20 flex flex-col items-end gap-2 pointer-events-auto">
      {/* Quick "Yakınımdaki Yardım Noktaları" Hero Button */}
      <button
        onClick={onOpenHelpPoints}
        className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)] border border-blue-400/40 transition-transform active:scale-95"
        title="Kadıköy pilot yardım noktaları (demo)"
      >
        <LifeBuoy className="w-4 h-4 text-white animate-spin-slow" />
        <span className="hidden xs:inline">Yardım Noktaları</span>
      </button>

      {/* Layer Toggles Group */}
      <div className="bg-navy-950/90 backdrop-blur-md border border-navy-800/80 rounded-2xl p-1.5 shadow-card-dark flex flex-col gap-1">
        {/* Street Lighting Layer */}
        <button
          onClick={() => setShowStreetLayer((prev) => !prev)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
            showStreetLayer
              ? 'bg-brand-500/20 text-brand-300 border border-brand-500/40 shadow-glow-cyan'
              : 'text-slate-400 hover:text-slate-200 hover:bg-navy-800/60'
          }`}
          title="Kadıköy pilot sokak puanları (demo)"
        >
          <Lightbulb
            className={`w-3.5 h-3.5 ${showStreetLayer ? 'text-brand-300' : 'text-slate-400'}`}
          />
          <span className="hidden sm:inline">Pilot Sokaklar</span>
        </button>

        {/* Community Warnings Layer */}
        <button
          onClick={() => setShowWarningsLayer((prev) => !prev)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
            showWarningsLayer
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-navy-800/60'
          }`}
          title="Kadıköy pilot uyarıları (demo)"
        >
          <AlertTriangle
            className={`w-3.5 h-3.5 ${showWarningsLayer ? 'text-rose-400' : 'text-slate-400'}`}
          />
          <span className="hidden sm:inline">Pilot Uyarılar</span>
        </button>

        {/* Help Points Layer */}
        <button
          onClick={() => setShowHelpPointsLayer((prev) => !prev)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
            showHelpPointsLayer
              ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-navy-800/60'
          }`}
          title="Kadıköy pilot yardım noktaları (demo)"
        >
          <ShieldAlert
            className={`w-3.5 h-3.5 ${showHelpPointsLayer ? 'text-blue-300' : 'text-slate-400'}`}
          />
          <span className="hidden sm:inline">Yardım Noktaları</span>
        </button>

        {/* Night Open Businesses Layer */}
        <button
          onClick={() => setShowBusinessLayer((prev) => !prev)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
            showBusinessLayer
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-navy-800/60'
          }`}
          title="Kadıköy pilot işletmeler (demo)"
        >
          <Store
            className={`w-3.5 h-3.5 ${showBusinessLayer ? 'text-amber-300' : 'text-slate-400'}`}
          />
          <span className="hidden sm:inline">Pilot İşletmeler</span>
        </button>
      </div>

      {/* Locate Me (GPS) Button */}
      <button
        onClick={onLocateUser}
        disabled={isLocating}
        title="Mevcut Konumuma Git"
        className="w-10 h-10 rounded-2xl bg-navy-950/90 hover:bg-navy-900 border border-navy-800/90 text-brand-400 shadow-card-dark flex items-center justify-center transition-all active:scale-95 disabled:opacity-50"
      >
        <Navigation
          className={`w-5 h-5 ${isLocating ? 'animate-spin text-brand-300' : ''}`}
        />
      </button>
    </div>
  );
};
