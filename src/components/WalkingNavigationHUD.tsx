import React from 'react';
import {
  Navigation2,
  Clock,
  Compass,
  AlertTriangle,
  X,
  RotateCcw,
  Footprints,
  Share2,
  CheckCircle2,
} from 'lucide-react';
import { LiveWalkingState } from '../types';

interface WalkingNavigationHUDProps {
  state: LiveWalkingState;
  onEndWalk: () => void;
  onCompleteTrip: () => void;
  onShareJourney: () => void;
  onRecalculateRoute: () => void;
}

export const WalkingNavigationHUD: React.FC<WalkingNavigationHUDProps> = ({
  state,
  onEndWalk,
  onCompleteTrip,
  onShareJourney,
  onRecalculateRoute,
}) => {
  if (!state.isActive) return null;

  const arrivalTime = new Date(Date.now() + state.remainingDurationMinutes * 60000)
    .toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="fixed top-14 left-3 right-3 sm:left-1/2 sm:-translate-x-1/2 sm:w-[480px] z-40 bg-navy-950/95 backdrop-blur-xl border border-cyan-500/50 rounded-3xl p-4 shadow-[0_10px_35px_rgba(6,182,212,0.3)] text-slate-100 animate-slide-up space-y-3">
      {/* Top Status Row */}
      <div className="flex items-center justify-between pb-2.5 border-b border-navy-850">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-300 flex items-center gap-1.5">
            <Footprints className="w-3.5 h-3.5" /> Canlı Yürüyüş Modu
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onShareJourney}
            className="px-2.5 py-1 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center gap-1 transition-colors"
            title="Yolculuğumu Paylaş"
          >
            <Share2 className="w-3 h-3" />
            <span className="hidden xs:inline">Paylaş</span>
          </button>

          <button
            onClick={onEndWalk}
            className="p-1 rounded-xl bg-navy-850 hover:bg-rose-950/60 hover:text-rose-300 text-slate-400 text-xs font-semibold transition-colors"
            title="Yürüyüşü İptal Et / Sonlandır"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Primary Metrics: Distance & Arrival */}
      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-baseline gap-1.5">
            <span>{state.remainingDurationMinutes}</span>
            <span className="text-xs sm:text-sm font-semibold text-cyan-300">dakika</span>
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            Kalan Mesafe: <strong className="text-white font-mono">{state.remainingDistanceMeters}m</strong>
          </div>
        </div>

        <div className="text-right">
          <div className="text-[10px] uppercase font-bold text-slate-400">
            Tahmini Varış
          </div>
          <div className="text-lg sm:text-xl font-bold text-white font-mono mt-0.5">
            {arrivalTime}
          </div>
        </div>
      </div>

      {/* Current Navigation Step */}
      <div className="p-2.5 rounded-2xl bg-cyan-950/40 border border-cyan-800/40 flex items-start gap-2.5">
        <Navigation2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div className="text-xs text-cyan-100 leading-snug">
          {state.currentStepText || 'Güzergâh boyunca aydınlık ana arterleri takip edin.'}
        </div>
      </div>

      {/* Off-Route Alert (if detected) */}
      {state.isOffRoute && (
        <div className="p-2.5 rounded-2xl bg-amber-950/70 border border-amber-500/50 flex items-center justify-between gap-2 text-xs text-amber-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Rotadan çıktınız görünüyor.</span>
          </div>
          <button
            onClick={onRecalculateRoute}
            className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-[11px] whitespace-nowrap flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Yeniden Hesapla</span>
          </button>
        </div>
      )}

      {/* Action Buttons: Yolculuğu Tamamla & Yolculuğumu Paylaş */}
      <div className="grid grid-cols-2 gap-2 pt-1 border-t border-navy-850">
        <button
          type="button"
          onClick={onCompleteTrip}
          className="py-2.5 px-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-navy-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-glow-teal transition-transform active:scale-98"
        >
          <CheckCircle2 className="w-4 h-4 text-navy-950" />
          <span>Yolculuğu Tamamla</span>
        </button>

        <button
          type="button"
          onClick={onShareJourney}
          className="py-2.5 px-3 rounded-2xl bg-navy-850 hover:bg-navy-800 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
        >
          <Share2 className="w-3.5 h-3.5 text-cyan-300" />
          <span>Yolculuğumu Paylaş</span>
        </button>
      </div>
    </div>
  );
};
