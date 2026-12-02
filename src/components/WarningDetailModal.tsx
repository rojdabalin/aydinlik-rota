import React, { useState } from 'react';
import {
  X,
  Clock,
  MapPin,
  CheckCircle,
  ThumbsUp,
  AlertCircle,
} from 'lucide-react';
import { CommunityWarning } from '../types';

interface WarningDetailModalProps {
  warning: CommunityWarning | null;
  onClose: () => void;
  onConfirmWarning: (
    warningId: string
  ) => Promise<{ success: boolean; message: string }> | { success: boolean; message: string };
}

export const WarningDetailModal: React.FC<WarningDetailModalProps> = ({
  warning,
  onClose,
  onConfirmWarning,
}) => {
  const [confirmed, setConfirmed] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!warning) return null;

  const isOld = Date.now() - warning.timestamp > 48 * 60 * 60 * 1000;

  const handleConfirm = async () => {
    const res = await onConfirmWarning(warning.id);
    setFeedback(res.message);
    setConfirmed(true);
    setTimeout(() => {
      setFeedback(null);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-navy-950/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-navy-900 border border-amber-500/40 rounded-3xl p-5 shadow-2xl text-slate-100 relative max-h-[85vh] overflow-y-auto">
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
            <span className="text-[11px] uppercase font-bold tracking-widest text-amber-400">
              Topluluk Uyarısı
            </span>
            {warning.isSampleData && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-navy-800 text-slate-400 border border-navy-750">
                Örnek Bildirim
              </span>
            )}
          </div>
          <h3 className="text-lg font-bold text-white mt-1 leading-snug">
            {warning.categoryLabel}
          </h3>
        </div>

        {/* Verification Status */}
        <div className="mt-3">
          {warning.isVerified ? (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>{warning.confirmationsCount} kullanıcı tarafından doğrulandı</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-medium">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>Topluluk Bildirimi — Henüz Resmi Teyit Edilmedi ({warning.confirmationsCount} bildirim)</span>
            </div>
          )}
        </div>

        {/* Old Warning Decay Notice */}
        {isOld && (
          <div className="mt-2 text-[11px] text-slate-400 bg-navy-950 p-2 rounded-xl border border-navy-800">
            ⚠️ Bu bildirim 48 saatten daha eskidir; güncelliğini yitirmiş veya sorun giderilmiş olabilir.
          </div>
        )}

        {/* Street & Date Details */}
        <div className="mt-4 space-y-2 text-xs text-slate-300">
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-navy-950/70 border border-navy-800">
            <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
            <div>
              <div className="text-[10px] text-slate-400 font-semibold">Konum</div>
              <div className="text-white font-medium">{warning.streetName}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-navy-950/70 border border-navy-800">
            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
            <div>
              <div className="text-[10px] text-slate-400 font-semibold">Bildirim Tarihi</div>
              <div className="text-white font-medium">{warning.createdAt}</div>
            </div>
          </div>
        </div>

        {/* Description */}
        {warning.description && (
          <div className="mt-3 p-3 rounded-xl bg-navy-950/50 border border-navy-800 text-xs text-slate-300 italic">
            &quot;{warning.description}&quot;
          </div>
        )}

        {/* Feedback Alert */}
        {feedback && (
          <div className="mt-3 p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-xs text-emerald-300">
            {feedback}
          </div>
        )}

        {/* Confirmation Button */}
        <button
          onClick={handleConfirm}
          disabled={confirmed}
          className="w-full mt-4 py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-navy-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-glow-amber"
        >
          <ThumbsUp className="w-4 h-4 text-navy-950" />
          <span>{confirmed ? 'Bildirimi Doğruladınız' : 'Ben de Gördüm / Doğrula'}</span>
        </button>
      </div>
    </div>
  );
};