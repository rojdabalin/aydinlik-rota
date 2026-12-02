import React from 'react';
import {
  CheckCircle2,
  Clock,
  Compass,
  Sparkles,
  ArrowRight,
  MessageSquarePlus,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { RouteType } from '../types';

interface TripSummaryCardProps {
  originName: string;
  destinationName: string;
  distanceMeters: number;
  durationMinutes: number;
  routeType: RouteType;
  isEvaluated: boolean;
  onOpenEvaluation: () => void;
  onReturnToMap: () => void;
}

export const TripSummaryCard: React.FC<TripSummaryCardProps> = ({
  originName,
  destinationName,
  distanceMeters,
  durationMinutes,
  routeType,
  isEvaluated,
  onOpenEvaluation,
  onReturnToMap,
}) => {
  const formatDistance = (meters: number) => {
    if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
    return `${meters} metre`;
  };

  const getRouteLabel = (type: RouteType) => {
    switch (type) {
      case 'bright':
        return 'Alternatif Yaya Güzergâhı 1';
      case 'lively':
        return 'Alternatif Yaya Güzergâhı 2';
      case 'shortest':
        return 'Yaya Güzergâhı';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-navy-900 border border-emerald-500/40 rounded-3xl p-6 shadow-2xl text-slate-100 text-center relative">
        {/* Top Success Badge */}
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center shadow-glow-teal mb-3 animate-pulse">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <span className="text-[11px] uppercase font-bold tracking-widest text-emerald-400">
          Tebrikler!
        </span>
        <h2 className="text-xl font-black text-white mt-1">
          Yolculuk Tamamlandı
        </h2>
        <p className="text-xs text-slate-300 mt-1">
          {originName} → {destinationName}
        </p>

        {/* Trip Metrics Card */}
        <div className="mt-5 p-4 rounded-2xl bg-navy-950/80 border border-navy-750 grid grid-cols-2 gap-3 text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase font-semibold">Yolculuk Süresi</span>
              <span className="text-sm font-extrabold text-white">{durationMinutes} dakika</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase font-semibold">Toplam Mesafe</span>
              <span className="text-sm font-extrabold text-white">{formatDistance(distanceMeters)}</span>
            </div>
          </div>
        </div>

        {/* Selected Route Info */}
        <div className="mt-3 p-3 rounded-2xl bg-navy-950/50 border border-navy-800 flex items-center justify-between text-xs text-slate-300">
          <span className="text-slate-400 font-medium">Tercih Edilen Güzergâh:</span>
          <span className="text-cyan-300 font-bold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            {getRouteLabel(routeType)}
          </span>
        </div>

        {/* Evaluation status indicator */}
        <div className="mt-4">
          {isEvaluated ? (
            <div className="p-3 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 text-xs text-emerald-300 flex items-center justify-center gap-2">
              <Star className="w-4 h-4 text-emerald-400" />
              <span>Değerlendirmeniz bu cihazdaki pilot veriye kaydedildi</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenEvaluation}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-navy-950 font-bold text-xs sm:text-sm shadow-glow-teal flex items-center justify-center gap-2 transition-transform active:scale-98"
            >
              <MessageSquarePlus className="w-4 h-4 text-navy-950" />
              <span>Yolculuğunu Değerlendir</span>
            </button>
          )}
        </div>

        {/* Return to Map button */}
        <div className="mt-3">
          <button
            type="button"
            onClick={onReturnToMap}
            className="w-full py-2.5 px-4 rounded-xl bg-navy-850 hover:bg-navy-800 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-navy-750"
          >
            <span>Haritaya Dön</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

