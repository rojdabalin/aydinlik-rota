import React, { useState } from 'react';
import {
  X,
  Shield,
  PlusCircle,
  Clock,
  MapPin,
  Phone,
  Navigation,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { HelpPoint } from '../types';

interface HelpPointsModalProps {
  helpPoints: HelpPoint[];
  isOpen: boolean;
  onClose: () => void;
  onSelectHelpPoint: (point: HelpPoint) => void;
  onRouteToHelpPoint: (point: HelpPoint) => void;
}

export const HelpPointsModal: React.FC<HelpPointsModalProps> = ({
  helpPoints,
  isOpen,
  onClose,
  onSelectHelpPoint,
  onRouteToHelpPoint,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'Tümü' },
    { id: 'police', label: '👮 Karakol / Polis' },
    { id: 'hospital', label: '🏥 Hastane / Acil' },
    { id: 'pharmacy', label: '💊 Nöbetçi Eczane' },
    { id: 'gas_station', label: '⛽ 24h İstasyon' },
    { id: 'cafe_24h', label: '☕ Açık İşletmeler' },
  ];

  const filteredPoints =
    selectedCategory === 'all'
      ? helpPoints
      : helpPoints.filter((hp) => hp.category === selectedCategory);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-navy-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg bg-navy-900 border border-navy-750 rounded-3xl p-5 sm:p-6 shadow-2xl text-slate-100 relative max-h-[88vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-navy-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="pr-8 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="text-[11px] uppercase font-bold tracking-widest text-cyan-400">
              Pilot Yardım Noktaları
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-white mt-1">
            Yakınımdaki Yardım Alınabilecek Noktalar
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Bu liste yalnızca Kadıköy pilot örnek verileridir. İşletmelerin açık olduğunu veya güvenilirliğini doğrulamaz; acil durumda 112'yi arayın.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 mb-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-glow-cyan'
                  : 'bg-navy-950/70 border border-navy-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Locations List */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {filteredPoints.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              Bu bölgede doğrulanmış yardım noktası verimiz yok. Pilot liste yalnızca Kadıköy içindir; acil ihtiyaçta 112'yi arayın.
            </div>
          ) : (
            filteredPoints.map((point) => {
              const isOpen24 = point.openStatus === 'open_24h' || point.openStatus === 'open_verified';
              const isUnverified = point.openStatus === 'unverified_hours';

              return (
                <div
                  key={point.id}
                  className="p-3.5 rounded-2xl bg-navy-950/80 border border-navy-800/90 hover:border-navy-700 transition-all flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-navy-850 text-cyan-300 border border-navy-750">
                          {point.categoryLabel}
                        </span>
                        {point.distanceMeters !== undefined && (
                          <span className="text-[11px] font-bold text-emerald-400">
                            ~{point.distanceMeters}m (kuş uçuşu, yürüme süresi değil)
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-white mt-1">
                        {point.name}
                      </h3>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div>
                    {isOpen24 ? (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        {'Pilot veri · güncel saatleri ve adresi doğrulayın'}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                        <AlertCircle className="w-3 h-3 text-amber-400" />
                        {'Pilot veri · güncel saatleri ve adresi doğrulayın'}
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {point.address}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 pt-2 border-t border-navy-850">
                    <button
                      onClick={() => {
                        onSelectHelpPoint(point);
                        onClose();
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-navy-850 hover:bg-navy-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Haritada Göster</span>
                    </button>
                    <button
                      onClick={() => {
                        onRouteToHelpPoint(point);
                        onClose();
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-navy-950 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-glow-cyan"
                    >
                      <Navigation className="w-3.5 h-3.5 text-navy-950" />
                      <span>Buraya Rota Çiz</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Disclaimer Bottom Note */}
        <div className="pt-3 border-t border-navy-850 text-[10px] text-slate-400">
          * Yardım noktaları acil durumlarda sığınabileceğiniz veya destek alabileceğiniz açık kurumsal lokasyonlardır; hiçbir nokta kesin güvenlik garantisi sağlamaz.
        </div>
      </div>
    </div>
  );
};

