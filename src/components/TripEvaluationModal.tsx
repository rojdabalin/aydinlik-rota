import React, { useState } from 'react';
import {
  X,
  Lightbulb,
  Users,
  CheckCircle2,
  AlertTriangle,
  Send,
  ShieldCheck,
  Check,
} from 'lucide-react';
import {
  TripEvaluation,
  TripExpectationRating,
  TripIssueType,
  TripLightingRating,
  TripLivelinessRating,
  RouteType,
} from '../types';
import { StorageService } from '../services/storageService';

interface TripEvaluationModalProps {
  isOpen: boolean;
  onClose: () => void;
  tripId: string;
  routeType: RouteType;
  originName: string;
  destinationName: string;
  distanceMeters: number;
  durationMinutes: number;
  onEvaluationCompleted: (evaluation: TripEvaluation) => void;
}

export const TripEvaluationModal: React.FC<TripEvaluationModalProps> = ({
  isOpen,
  onClose,
  tripId,
  routeType,
  originName,
  destinationName,
  distanceMeters,
  durationMinutes,
  onEvaluationCompleted,
}) => {
  const [lighting, setLighting] = useState<TripLightingRating | ''>('');
  const [liveliness, setLiveliness] = useState<TripLivelinessRating | ''>('');
  const [metExpectations, setMetExpectations] = useState<TripExpectationRating | ''>('');
  const [issues, setIssues] = useState<TripIssueType[]>([]);
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const toggleIssue = (issue: TripIssueType) => {
    if (issue === 'no_issue') {
      setIssues(['no_issue']);
      return;
    }

    const withoutNoIssue = issues.filter((i) => i !== 'no_issue');
    if (withoutNoIssue.includes(issue)) {
      setIssues(withoutNoIssue.filter((i) => i !== issue));
    } else {
      setIssues([...withoutNoIssue, issue]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!lighting) {
      setError('Lütfen aydınlatma durumunu puanlayın.');
      return;
    }
    if (!liveliness) {
      setError('Lütfen sokak canlılığı durumunu puanlayın.');
      return;
    }
    if (!metExpectations) {
      setError('Lütfen rotanın beklentinizi karşılayıp karşılamadığını belirtin.');
      return;
    }
    if (issues.length === 0) {
      setError('Lütfen bir sorun yaşayıp yaşamadığınızı seçin (veya "Sorun yaşamadım" seçeneğini işaretleyin).');
      return;
    }

    setIsSubmitting(true);

    const result = await StorageService.addTripEvaluation({
      tripId,
      routeType,
      originName,
      destinationName,
      distanceMeters,
      durationMinutes,
      lightingRating: lighting as TripLightingRating,
      livelinessRating: liveliness as TripLivelinessRating,
      metExpectations: metExpectations as TripExpectationRating,
      issues,
      comment: comment.trim() || undefined,
    });

    setIsSubmitting(false);

    if (result.success && result.evaluation) {
      setIsSubmitted(true);
      setTimeout(() => {
        onEvaluationCompleted(result.evaluation!);
      }, 1500);
    } else {
      setError(result.message || 'Kayıt sırasında bir hata oluştu.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-navy-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg bg-navy-900 border border-emerald-500/40 rounded-3xl p-5 sm:p-6 shadow-2xl text-slate-100 relative max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-navy-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-8 px-4 text-center space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center shadow-glow-teal animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-black text-white">
              Teşekkürler!
            </h2>
            <p className="text-xs sm:text-sm text-emerald-200 leading-relaxed max-w-sm mx-auto">
              Değerlendirmen başarıyla kaydedildi. Gece yürüyen öğrencilerin ve kent sakinlerinin güzergâhlarını iyileştirmek için Aydınlık Rota topluluğuna katkı sağladın.
            </p>
          </div>
        ) : (
          <>
            <div className="pr-8">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span className="text-[11px] uppercase font-bold tracking-widest text-emerald-400">
                  Yolculuk Tamamlandı
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white mt-1">
                Yolculuğunu Değerlendir
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {originName} → {destinationName} arasındaki yürüyüş deneyimin nasıldı?
              </p>
            </div>

            {error && (
              <div className="mt-4 p-3 rounded-2xl bg-rose-950/70 border border-rose-500/50 text-xs text-rose-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-2 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-cyan-400" />
                  <span>1. Güzergâhın aydınlatması nasıldı?</span>
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {[
                    { id: 'very_good', label: 'Çok iyi' },
                    { id: 'good', label: 'İyi' },
                    { id: 'moderate', label: 'Orta' },
                    { id: 'poor', label: 'Yetersiz' },
                    { id: 'very_poor', label: 'Çok kötü' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLighting(opt.id as TripLightingRating)}
                      className={`py-2 px-1 rounded-xl text-[11px] font-semibold border transition-all text-center ${lighting === opt.id
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-glow-cyan'
                          : 'bg-navy-950/70 border-navy-800 text-slate-400 hover:text-slate-200'
                        }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-2 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-purple-400" />
                  <span>2. Sokaklar ne kadar hareketliydi?</span>
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {[
                    { id: 'very_busy', label: 'Çok işlek' },
                    { id: 'busy', label: 'İşlek' },
                    { id: 'moderate', label: 'Orta' },
                    { id: 'deserted', label: 'Issız' },
                    { id: 'very_deserted', label: 'Çok ıssız' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLiveliness(opt.id as TripLivelinessRating)}
                      className={`py-2 px-1 rounded-xl text-[11px] font-semibold border transition-all text-center ${liveliness === opt.id
                          ? 'bg-purple-500/20 text-purple-300 border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.35)]'
                          : 'bg-navy-950/70 border-navy-800 text-slate-400 hover:text-slate-200'
                        }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-2">
                  3. Önerilen rota beklentini karşıladı mı?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'yes', label: 'Evet' },
                    { id: 'partially', label: 'Kısmen' },
                    { id: 'no', label: 'Hayır' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMetExpectations(opt.id as TripExpectationRating)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all ${metExpectations === opt.id
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400 shadow-glow-teal'
                          : 'bg-navy-950/70 border-navy-800 text-slate-400 hover:text-slate-200'
                        }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-2">
                  4. Yolculuk boyunca bir sorun yaşadın mı? (Çoklu seçim)
                </label>
                <div className="space-y-1.5">
                  {[
                    { id: 'broken_light', label: '💡 Sokak lambası çalışmıyordu' },
                    { id: 'roadwork', label: '🚧 Yol çalışması vardı' },
                    { id: 'closed_sidewalk', label: '🚷 Kaldırım kullanılamıyordu' },
                    { id: 'deserted', label: '🍃 Sokak beklediğimden daha ıssızdı' },
                    { id: 'no_issue', label: '✅ Herhangi bir sorun yaşamadım' },
                  ].map((opt) => {
                    const isChecked = issues.includes(opt.id as TripIssueType);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleIssue(opt.id as TripIssueType)}
                        className={`w-full p-2.5 rounded-xl text-xs text-left border flex items-center justify-between transition-all ${isChecked
                            ? opt.id === 'no_issue'
                              ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200'
                              : 'bg-amber-950/60 border-amber-500/50 text-amber-200'
                            : 'bg-navy-950/60 border-navy-800 text-slate-300 hover:bg-navy-850'
                          }`}
                      >
                        <span>{opt.label}</span>
                        {isChecked && <Check className="w-4 h-4 shrink-0 text-current" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1.5">
                  5. Eklemek istediğin bir yorum var mı? (İsteğe Bağlı)
                </label>
                <textarea
                  rows={2}
                  maxLength={200}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Güzergâh hakkında toplulukla paylaşmak istediğin notlar..."
                  className="w-full px-3 py-2 bg-navy-950 border border-navy-750 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>

              <div className="p-2.5 rounded-xl bg-navy-950/70 border border-navy-800 text-[10px] text-slate-400 flex items-start gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <p>
                  Yolculuk değerlendirmeniz tamamen anonimdir. Rota üzerindeki sokaklar ancak yeterli bildirim bulunduğunda güncellenir.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-navy-950 font-bold text-sm shadow-glow-teal flex items-center justify-center gap-2 transition-transform active:scale-98 disabled:opacity-50"
              >
                <Send className="w-4 h-4 text-navy-950" />
                <span>{isSubmitting ? 'Kaydediliyor...' : 'Değerlendirmeyi Gönder'}</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};