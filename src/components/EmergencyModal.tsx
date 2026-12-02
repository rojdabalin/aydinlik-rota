import React, { useState } from 'react';
import {
  X,
  PhoneCall,
  AlertOctagon,
  ShieldAlert,
  Copy,
  Check,
  Share2,
  MapPin,
  LifeBuoy,
} from 'lucide-react';

interface EmergencyModalProps {
  isOpen: boolean;
  userLocation: [number, number] | null;
  onClose: () => void;
  onOpenHelpPoints: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({
  isOpen,
  userLocation,
  onClose,
  onOpenHelpPoints,
}) => {
  const [copied, setCopied] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);

  if (!isOpen) return null;

  const locationText = userLocation
    ? `Kadıköy / İstanbul (Koordinat: ${userLocation[0].toFixed(5)}, ${userLocation[1].toFixed(5)}) - https://maps.google.com/?q=${userLocation[0]},${userLocation[1]}`
    : 'Kadıköy / İstanbul (Mevcut konum alınamadı)';

  const handleCopyLocation = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(
        `Acil Durum Bildirimi - Bulunduğum Konum: ${locationText}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShareLocation = async () => {
    const shareData = {
      title: 'Aydınlık Rota — Konum Bilgisi',
      text: `Bulunduğum Konum: ${locationText}`,
      url: userLocation ? `https://maps.google.com/?q=${userLocation[0]},${userLocation[1]}` : undefined,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setShareSuccess(true);
        setTimeout(() => setShareSuccess(false), 2000);
      } catch (err) {
        // user dismissed or not supported
      }
    } else {
      // Fallback: Copy to clipboard
      handleCopyLocation();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-navy-900 border border-rose-500/40 rounded-3xl p-5 sm:p-6 shadow-2xl text-slate-100 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-navy-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Emergency Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 animate-pulse">
            <PhoneCall className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white">
              Acil Durum & Yardım
            </h3>
            <p className="text-xs text-rose-300 font-medium">
              Türkiye Acil Çağrı Merkezi: 112
            </p>
          </div>
        </div>

        {/* Primary Call 112 Button */}
        <a
          href="tel:112"
          className="mt-4 w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(239,68,68,0.4)] active:scale-98 transition-transform"
        >
          <PhoneCall className="w-5 h-5" />
          <span>112 Acil Çağrı'yı Ara</span>
        </a>

        {/* Location Sharing Tools */}
        <div className="mt-4 p-3.5 rounded-2xl bg-navy-950/80 border border-navy-800 space-y-2.5">
          <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>Mevcut Konum Bilgisi</span>
          </div>

          <p className="text-xs text-slate-400 break-words font-mono bg-navy-900 p-2 rounded-xl border border-navy-850">
            {locationText}
          </p>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={handleCopyLocation}
              className="py-2 px-3 rounded-xl bg-navy-800 hover:bg-navy-750 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Kopyalandı!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Konumu Kopyala</span>
                </>
              )}
            </button>

            <button
              onClick={handleShareLocation}
              className="py-2 px-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Konumu Paylaş</span>
            </button>
          </div>
        </div>

        {/* Shortcut to Nearby Help Points */}
        <div className="mt-3">
          <button
            onClick={() => {
              onClose();
              onOpenHelpPoints();
            }}
            className="w-full py-2.5 px-3 rounded-2xl bg-navy-850 hover:bg-navy-800 border border-navy-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <LifeBuoy className="w-4 h-4 text-cyan-400" />
            <span>Yakınımdaki Yardım Noktalarını Listele (Karakol / Acil)</span>
          </button>
        </div>

        {/* Official Advice & Disclaimer */}
        <div className="mt-3.5 space-y-2 text-xs text-slate-300 bg-navy-950/70 p-3 rounded-2xl border border-navy-800">
          <div className="flex items-start gap-2">
            <AlertOctagon className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p>
              Tehlikede hissettiğinizde vakit kaybetmeden <strong>112</strong>'yi arayabilir veya en yakın açık kurumsal noktaya sığınabilirsiniz.
            </p>
          </div>
          <div className="flex items-start gap-2 pt-2 border-t border-navy-800 text-[11px] text-slate-400">
            <ShieldAlert className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
            <p>
              Aydınlık Rota resmi acil durum servisi değildir; doğrudan polis sevki yapmaz.
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-3.5 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-750 text-slate-300 text-xs font-semibold"
        >
          Kapat
        </button>
      </div>
    </div>
  );
};
