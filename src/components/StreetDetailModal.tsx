import React from 'react';
import { X, Lightbulb, Users, Clock, MessageSquarePlus, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Street } from '../types';

interface StreetDetailModalProps {
  street: Street | null;
  onClose: () => void;
  onOpenReport: (street: Street) => void;
}

export const StreetDetailModal: React.FC<StreetDetailModalProps> = ({
  street,
  onClose,
  onOpenReport,
}) => {
  if (!street) return null;

  const isBright = street.lightingStatus === 'bright';
  const isLively = street.livelinessStatus === 'busy';

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-navy-950/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-navy-900 border border-navy-750 rounded-3xl p-5 shadow-2xl text-slate-100 relative max-h-[85vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-navy-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="pr-8">
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase font-bold tracking-widest text-cyan-400">
              {street.neighborhood}
            </span>
            {street.isDemoData && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-navy-800 text-slate-400 border border-navy-700">
                Örnek Veri
              </span>
            )}
          </div>
          <h3 className="text-lg font-bold text-white mt-0.5 leading-snug">
            {street.name}
          </h3>
        </div>

        {/* Data Sufficiency Badge */}
        <div className="mt-3">
          {street.isSufficientData ? (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Yeterli topluluk verisi mevcut</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-medium">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>Henüz az bildirim var (Yeterli veri yok)</span>
            </div>
          )}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          {/* Lighting */}
          <div className="p-3 rounded-2xl bg-navy-950/70 border border-navy-800">
            <div className="flex items-center gap-2 text-cyan-400 mb-1">
              <Lightbulb className="w-4 h-4" />
              <span className="text-xs font-semibold">Aydınlatma</span>
            </div>
            <div className="text-lg font-extrabold text-white">
              {isBright ? 'Aydınlık' : street.lightingStatus === 'moderate' ? 'Orta' : 'Karanlık'}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Topluluk Skoru: %{street.lightingScore}
            </div>
          </div>

          {/* Liveliness */}
          <div className="p-3 rounded-2xl bg-navy-950/70 border border-navy-800">
            <div className="flex items-center gap-2 text-emerald-400 mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs font-semibold">Canlılık</span>
            </div>
            <div className="text-lg font-extrabold text-white">
              {isLively ? 'İşlek' : street.livelinessStatus === 'moderate' ? 'Orta' : 'Issız'}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Topluluk Skoru: %{street.livelinessScore}
            </div>
          </div>
        </div>

        {/* Street Tags */}
        {street.tags && street.tags.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {street.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[11px] px-2.5 py-1 rounded-xl bg-navy-800 text-slate-300 border border-navy-700/60"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Stats Row */}
        <div className="flex items-center justify-between text-xs text-slate-400 mt-4 pt-3 border-t border-navy-800">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Son bildirim: {street.lastReportedAt}</span>
          </div>
          <div>
            <strong>{street.ratingCount}</strong> kişi değerlendirdi
          </div>
        </div>

        {/* Action Button: Bildirim Ekle */}
        <button
          onClick={() => {
            onClose();
            onOpenReport(street);
          }}
          className="w-full mt-4 py-3 px-4 rounded-2xl bg-brand-500 hover:bg-brand-400 text-navy-950 font-bold text-sm shadow-glow-cyan flex items-center justify-center gap-2 transition-transform active:scale-95"
        >
          <MessageSquarePlus className="w-4 h-4 text-navy-950" />
          <span>Bu Sokak İçin Bildirim Yap</span>
        </button>
      </div>
    </div>
  );
};

