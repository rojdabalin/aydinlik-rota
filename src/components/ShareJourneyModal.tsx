import React, { useState, useEffect } from 'react';
import {
  X,
  Share2,
  Copy,
  Check,
  Clock,
  Compass,
  ShieldCheck,
  MessageCircle,
  Ban,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { RouteOption, SharedJourney } from '../types';
import { ShareService } from '../services/shareService';

interface ShareJourneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  originName: string;
  originCoord: [number, number];
  destinationName: string;
  destinationCoord: [number, number];
  route: RouteOption;
  existingJourney?: SharedJourney | null;
  onJourneyCreated?: (journey: SharedJourney) => void;
}

export const ShareJourneyModal: React.FC<ShareJourneyModalProps> = ({
  isOpen,
  onClose,
  originName,
  originCoord,
  destinationName,
  destinationCoord,
  route,
  existingJourney,
  onJourneyCreated,
}) => {
  const [journey, setJourney] = useState<SharedJourney | null>(null);
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [isRevoked, setIsRevoked] = useState(false);
  const [canWebShare, setCanWebShare] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;

    const initJourney = async () => {
      if (existingJourney && !existingJourney.isRevoked) {
        if (!isMounted) return;
        setJourney(existingJourney);
        setShareUrl(ShareService.getShareUrl(existingJourney.id));
        setIsRevoked(existingJourney.isRevoked);
      } else {
        const created = await ShareService.createSharedJourney(
          originName,
          originCoord,
          destinationName,
          destinationCoord,
          route
        );
        if (!isMounted) return;
        setJourney(created);
        setShareUrl(ShareService.getShareUrl(created.id));
        setIsRevoked(false);
        if (onJourneyCreated) onJourneyCreated(created);
      }
    };

    initJourney();

    if (typeof navigator !== 'undefined' && !!navigator.share) {
      setCanWebShare(true);
    }

    return () => {
      isMounted = false;
    };
  }, [isOpen, existingJourney, originName, originCoord, destinationName, destinationCoord, route, onJourneyCreated]);

  if (!isOpen || !journey) return null;

  const formatDistance = (meters: number) => {
    if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
    return `${meters} metre`;
  };

  const handleCopyLink = () => {
    if (navigator.clipboard && shareUrl) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleWhatsAppShare = () => {
    const text = ShareService.getWhatsAppMessage(journey, shareUrl);
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    const text = ShareService.getWhatsAppMessage(journey, shareUrl);
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Aydınlık Rota — Yolculuk Bilgisi',
          text,
          url: shareUrl,
        });
      } catch (err) {
        // user cancelled or share failed
      }
    } else {
      handleCopyLink();
    }
  };

  const handleRevokeShare = async () => {
    if (
      confirm(
        'Bu yolculuğun paylaşım bağlantısını iptal etmek istediğinize emin misiniz? Bağlantıyı alan kişiler artık detayları göremeyecek.'
      )
    ) {
      await ShareService.revokeSharedJourney(journey.id);
      setIsRevoked(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-navy-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg bg-navy-900 border border-cyan-500/40 rounded-3xl p-5 sm:p-6 shadow-2xl text-slate-100 relative max-h-[90vh] overflow-y-auto">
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
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="text-[11px] uppercase font-bold tracking-widest text-cyan-400">
              Yolculuk Güvenliği
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-white mt-1">
            Yolculuğumu Paylaş
          </h2>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Yürüdüğün güzergâhı ve tahmini varış saatini bir yakınınla güvenle paylaş.
          </p>
        </div>

        {/* Journey Summary Card */}
        <div className="mt-4 p-4 rounded-2xl bg-navy-950/90 border border-navy-750 space-y-3">
          <div className="flex items-center justify-between border-b border-navy-850 pb-2">
            <span className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {journey.routeTitle}
            </span>
            <span className="text-xs font-mono font-bold text-white bg-navy-850 px-2.5 py-0.5 rounded-md border border-navy-750">
              Varış: {journey.estimatedArrival}
            </span>
          </div>

          <div className="space-y-1.5 text-xs text-slate-300">
            <div className="flex items-start gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 mt-1 shrink-0"></div>
              <div>
                <span className="text-slate-400 text-[10px] block uppercase font-semibold">Başlangıç</span>
                <span className="font-semibold text-white">{journey.originName}</span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <div className="w-2.5 h-2.5 rounded-sm bg-emerald-400 mt-1 shrink-0"></div>
              <div>
                <span className="text-slate-400 text-[10px] block uppercase font-semibold">Varış</span>
                <span className="font-semibold text-white">{journey.destinationName}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-2 border-t border-navy-850 text-slate-300">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{journey.durationMinutes} dakika</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-slate-400" />
              <span>{formatDistance(journey.distanceMeters)}</span>
            </span>
            <span>•</span>
            <span className="text-cyan-400 font-semibold">
              {journey.lightingScore >= 0 ? `%${journey.lightingScore} Aydınlık` : 'Aydınlık: Veri yok'}
            </span>
          </div>
        </div>

        {/* Revoked Status Notice */}
        {isRevoked ? (
          <div className="mt-4 p-3 rounded-2xl bg-rose-950/70 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold">Paylaşım İptal Edildi</strong>
              Bu bağlantı geçersiz kılınmıştır. Karşı taraf sayfayı açtığında iptal edildiğini görecektir.
            </div>
          </div>
        ) : (
          <>
            {/* Action Buttons */}
            <div className="mt-4 space-y-2">
              {/* Option A: WhatsApp ile Paylaş */}
              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-navy-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,211,102,0.35)] transition-transform active:scale-98"
              >
                <MessageCircle className="w-4 h-4 text-navy-950 fill-navy-950" />
                <span>WhatsApp ile Paylaş</span>
              </button>

              {/* Option B: Bağlantıyı Kopyala */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="flex-1 h-11 px-3 bg-navy-950 border border-navy-750 rounded-xl text-xs text-slate-300 font-mono truncate focus:outline-none select-all"
                />
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="h-11 px-4 rounded-xl bg-navy-850 hover:bg-navy-750 text-cyan-300 font-bold text-xs flex items-center gap-1.5 border border-navy-700 transition-colors whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Kopyalandı!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Kopyala</span>
                    </>
                  )}
                </button>
              </div>

              {/* Option C: Diğer Uygulamalarla Paylaş */}
              {canWebShare && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="w-full py-2.5 px-4 rounded-xl bg-navy-850 hover:bg-navy-800 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 border border-navy-750 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Cihazın Menüsüyle Paylaş (SMS, Mesaj, vb.)</span>
                </button>
              )}
            </div>

            {/* Option D: Paylaşımı Durdur / İptal Et */}
            <div className="mt-3 pt-3 border-t border-navy-850">
              <button
                type="button"
                onClick={handleRevokeShare}
                className="w-full py-2 px-3 rounded-xl hover:bg-rose-950/40 text-rose-400 hover:text-rose-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Ban className="w-3.5 h-3.5" />
                <span>Paylaşımı Durdur / Bağlantıyı İptal Et</span>
              </button>
            </div>
          </>
        )}

        {/* Mandatory Privacy & Security Disclosure */}
        <div className="mt-3 pt-3 border-t border-navy-850/80 text-[10px] text-slate-400 leading-relaxed flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <p>
            <strong>Gizlilik İlkesi:</strong> Bu bağlantı sadece seçilen yürüyüş güzergâhını ve tahmini süreyi içerir. Canlı GPS konum takibi yapılmamaktadır. Bağlantı 2 saat sonra kendiliğinden geçerliliğini yitirir.
          </p>
        </div>
      </div>
    </div>
  );
};