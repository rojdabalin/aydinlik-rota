import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X, Footprints, Share2, ShieldAlert, Compass } from 'lucide-react';
import { RouteOption, RouteType } from '../types';

interface Props {
  shortestRoute: RouteOption;
  brightRoute: RouteOption | null;
  livelyRoute: RouteOption | null;
  selectedRouteType: RouteType;
  onSelectRouteType: (type: RouteType) => void;
  onStartWalking: (route: RouteOption) => void;
  onShareJourney: () => void;
  onClose: () => void;
}
const distance = (meters: number) => meters >= 1000 ? `${(meters / 1000).toFixed(1)} km` : `${meters} m`;

export const RouteComparisonCard: React.FC<Props> = ({ shortestRoute, brightRoute, livelyRoute, selectedRouteType, onSelectRouteType, onStartWalking, onShareJourney, onClose }) => {
  const [expanded, setExpanded] = useState(false);
  const options = [shortestRoute, brightRoute, livelyRoute].filter((r): r is RouteOption => !!r);
  const active = options.find((r) => r.id === selectedRouteType) ?? shortestRoute;
  const hasRealLightingData = active.lightingScore >= 0 && active.livelinessScore >= 0;
  return (
    <div className="w-full bg-navy-950/95 backdrop-blur-xl border border-navy-800/90 rounded-3xl p-4 shadow-[0_-10px_35px_rgba(0,0,0,0.6)] text-slate-100">
      <div className="flex justify-between items-center pb-2 border-b border-navy-850">
        <div className="flex gap-2 items-center">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-xs uppercase tracking-wider font-bold text-slate-400">{options.length} gerçek yaya güzergâhı</span>
        </div>
        <div className="flex gap-1">
          <button type="button" onClick={() => setExpanded(!expanded)} title="Detayları göster" className="p-1 text-slate-400">{expanded ? <ChevronDown size={17} /> : <ChevronUp size={17} />}</button>
          <button type="button" onClick={onClose} title="Rotayı kapat" className="p-1 text-slate-400"><X size={17} /></button>
        </div>
      </div>
      <div className={`grid gap-2 mt-3 ${options.length === 1 ? 'grid-cols-1' : options.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {options.map((option, i) => (
          <button type="button" key={option.id} onClick={() => onSelectRouteType(option.id)}
            className={`text-left p-3 rounded-2xl border ${active.id === option.id ? 'border-cyan-400 bg-cyan-950/70' : 'border-navy-800 bg-navy-900/60'}`}>
            <div className="text-[10px] text-cyan-300 font-bold uppercase flex gap-1 items-center"><Compass size={12}/>{i === 0 ? 'Yaya Rotası' : `Alternatif ${i}`}</div>
            <div className="text-lg font-bold mt-1">{option.durationMinutes} dk</div>
            <div className="text-xs text-slate-400">{distance(option.distanceMeters)}</div>
          </button>
        ))}
      </div>
      <div className="mt-3 p-3 rounded-xl bg-navy-900/80 border border-navy-800 text-xs text-slate-300">
        <div className="font-bold text-white mb-1">{active.title}</div>
        {active.description}
      </div>
      {!hasRealLightingData ? (
        <div className="mt-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex gap-2 items-start text-xs text-amber-200">
          <ShieldAlert className="shrink-0 w-4 h-4 mt-0.5"/>
          <span>Aydınlatma ve sokak canlılığı verisi bu rota için doğrulanmamıştır. Alternatif yollar güvenlik sırasına göre değil, yaya güzergâhı olarak listelenir.</span>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
          <div className="rounded-xl p-2 bg-navy-900">Aydınlatma: %{active.lightingScore}</div>
          <div className="rounded-xl p-2 bg-navy-900">Canlılık: %{active.livelinessScore}</div>
        </div>
      )}
      {expanded && (
        <div className="mt-3 space-y-1 max-h-40 overflow-auto text-xs border-t border-navy-800 pt-3">
          <div className="font-bold text-slate-300 mb-1">Güzergâhtaki yaya yolları</div>
          {active.segments.length ? active.segments.map((segment, index) => (
            <div key={index} className="flex justify-between gap-2 bg-navy-900 p-2 rounded-lg">
              <span className="truncate">{segment.streetName}</span><span className="shrink-0 text-slate-400">{distance(segment.lengthMeters)}</span>
            </div>
          )) : <span className="text-slate-400">Yol isimleri servis tarafından sağlanmadı.</span>}
        </div>
      )}
      <div className="grid grid-cols-2 gap-2 mt-3">
        <button type="button" onClick={() => onStartWalking(active)} className="flex items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-navy-950 font-bold text-xs px-2 py-3"><Footprints size={16}/> Yürüyüşe Başla</button>
        <button type="button" onClick={onShareJourney} className="flex items-center justify-center gap-1 rounded-xl border border-cyan-500/40 text-cyan-300 font-bold text-xs px-2 py-3"><Share2 size={16}/> Yolculuğumu Paylaş</button>
      </div>
      <p className="mt-2 text-[10px] text-slate-400">Güzergâh, OpenStreetMap verilerine dayanır; yolların açık veya güvenli olduğunu garanti etmez. Harita © OpenStreetMap katkıcıları.</p>
    </div>
  );
};
