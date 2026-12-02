import React from 'react';
import { X, Clock, MapPin, Phone, Store, CheckCircle, Sparkles } from 'lucide-react';
import { Business } from '../types';

interface BusinessDetailModalProps {
  business: Business | null;
  onClose: () => void;
  onSetAsDestination?: (business: Business) => void;
}

export const BusinessDetailModal: React.FC<BusinessDetailModalProps> = ({
  business,
  onClose,
  onSetAsDestination,
}) => {
  if (!business) return null;

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'cafe':
        return '☕ Kafe & Çalışma Alanı';
      case 'market':
        return '🛒 Gece Açık Market';
      case 'bakery':
        return '🥖 Gece Fırını & Pastane';
      case 'soup':
        return '🍲 7/24 Çorbacı & Restoran';
      case 'dorm':
        return '🏢 Öğrenci Yurdu & Konukevi';
      case '24h':
        return '🌙 24 Saat Açık Hizmet';
      default:
        return '🏪 İşletme';
    }
  };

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

        {/* Header Badges */}
        <div className="flex items-center gap-2 pr-8">
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-navy-800 text-cyan-300 border border-navy-700">
            {getCategoryLabel(business.category)}
          </span>
          {business.isSponsored && (
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 inline-flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-amber-300" /> Sponsorlu
            </span>
          )}
        </div>

        {/* Business Name */}
        <h3 className="text-lg font-bold text-white mt-2 leading-snug">
          {business.name}
        </h3>

        {/* Verification Status */}
        <div className="mt-2.5">
          {business.isVerifiedOpen ? (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Doğrulanmış Gece Açık İşletme</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Gece açık olduğu bildirilmiştir</span>
            </div>
          )}
        </div>

        {/* Details Grid */}
        <div className="mt-4 space-y-2.5 text-xs text-slate-300">
          {/* Hours */}
          <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-navy-950/70 border border-navy-800">
            <Clock className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Çalışma Saatleri
              </div>
              <div className="text-white font-medium mt-0.5">
                {business.openHours}
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-navy-950/70 border border-navy-800">
            <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Adres
              </div>
              <div className="text-white font-medium mt-0.5">
                {business.address}
              </div>
            </div>
          </div>

          {/* Phone if available */}
          {business.phone && (
            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-navy-950/70 border border-navy-800">
              <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  İletişim
                </div>
                <div className="text-slate-200 font-medium mt-0.5">
                  {business.phone}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Description */}
        <p className="mt-3 text-xs text-slate-400 leading-relaxed bg-navy-950/40 p-3 rounded-xl border border-navy-800">
          {business.description}
        </p>

        {/* Sponsored Note Disclaimer */}
        {business.isSponsored && (
          <div className="mt-2 text-[10px] text-amber-300/80 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
            {business.sponsorNote || 'Bu işletme sponsorlu olarak listelenmiştir. Sponsorlu işletmeler rota hesaplamasını veya puanlarını asla etkilemez.'}
          </div>
        )}

        {/* Action Button: Buraya Rota Çiz */}
        {onSetAsDestination && (
          <button
            onClick={() => {
              onSetAsDestination(business);
              onClose();
            }}
            className="w-full mt-4 py-3 px-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-bold text-sm shadow-glow-cyan flex items-center justify-center gap-2 transition-transform active:scale-95"
          >
            <MapPin className="w-4 h-4 text-navy-950" />
            <span>Buraya Rota Oluştur</span>
          </button>
        )}
      </div>
    </div>
  );
};

