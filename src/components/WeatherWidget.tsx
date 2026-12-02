import React, { useState } from 'react';
import { CloudRain, Wind, AlertCircle, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { WeatherInfo } from '../types';

interface WeatherWidgetProps {
  weather: WeatherInfo | null;
  isLoading: boolean;
  onRefresh: () => void;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({
  weather,
  isLoading,
  onRefresh,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!weather && !isLoading) {
    return (
      <div className="bg-navy-950/80 backdrop-blur-md border border-navy-800 rounded-2xl px-3 py-1.5 shadow-card-dark text-[11px] text-slate-400 flex items-center gap-2">
        <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
        <span>Hava durumu servisi şu an meşgul</span>
        <button
          onClick={onRefresh}
          className="p-1 hover:text-white"
          title="Tekrar Dene"
        >
          <RefreshCw className="w-3 h-3" />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-navy-950/90 backdrop-blur-md border border-navy-800/80 rounded-2xl shadow-card-dark text-slate-200 transition-all select-none">
      {/* Compact Main Pill */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 cursor-pointer hover:bg-navy-900/60 rounded-2xl"
      >
        <span className="text-xs font-bold text-white tracking-wide">
          {weather?.region || 'Kadıköy'}
        </span>
        <span className="text-slate-500">•</span>
        <span className="text-xs font-extrabold text-cyan-300">
          {weather?.temperature ?? 15}°C
        </span>
        <span className="text-xs">{weather?.description || '⛅ Parçalı Bulutlu'}</span>

        {/* Rain probability badge */}
        <div className="flex items-center gap-1 text-[11px] px-1.5 py-0.5 rounded-lg bg-navy-850 border border-navy-750 text-slate-300">
          <CloudRain className="w-3 h-3 text-cyan-400" />
          <span>%{weather?.precipitationProbability ?? 0}</span>
        </div>

        {/* Expand / Collapse arrow */}
        <button className="text-slate-400 ml-0.5">
          {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>
      </div>

      {/* Expanded Details */}
      {isExpanded && weather && (
        <div className="p-3 border-t border-navy-850 text-xs space-y-2 animate-fade-in">
          <div className="flex items-center justify-between text-slate-400 text-[11px]">
            <span className="flex items-center gap-1">
              <Wind className="w-3.5 h-3.5 text-emerald-400" />
              <span>Rüzgâr: {weather.windSpeed} km/s</span>
            </span>
            <span>Güncelleme: {weather.updatedAt}</span>
          </div>

          {/* Context Advisory Notice */}
          {weather.contextAlert ? (
            <div className="p-2 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-[11px] text-cyan-200 leading-relaxed flex items-start gap-1.5">
              <CloudRain className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
              <span>{weather.contextAlert}</span>
            </div>
          ) : (
            <div className="text-[11px] text-emerald-300 bg-emerald-950/40 p-1.5 rounded-lg border border-emerald-900/50">
              Yürüyüş için hava koşulları elverişli.
            </div>
          )}

          <div className="text-[10px] text-slate-500 text-right pt-0.5">
            Kaynak: Open-Meteo Canlı Meteoroloji Servisi
          </div>
        </div>
      )}
    </div>
  );
};

