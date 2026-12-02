import React, { useState } from 'react';
import {
  Lightbulb,
  Users,
  Send,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { LightingLevel, LivelinessLevel, Street, StreetEvaluation, WarningCategory } from '../types';

interface ReportTabProps {
  streets: Street[];
  evaluations: StreetEvaluation[];
  onSubmitEvaluation: (
    streetId: string,
    lighting: LightingLevel,
    liveliness: LivelinessLevel,
    comment?: string,
    warningCategory?: WarningCategory
  ) => Promise<{ success: boolean; message: string; updatedStreet?: Street }> | { success: boolean; message: string; updatedStreet?: Street };
}

export const ReportTab: React.FC<ReportTabProps> = ({
  streets,
  evaluations,
  onSubmitEvaluation,
}) => {
  const [selectedStreetId, setSelectedStreetId] = useState<string>(
    streets[0]?.id || ''
  );
  const [lighting, setLighting] = useState<LightingLevel>('bright');
  const [liveliness, setLiveliness] = useState<LivelinessLevel>('busy');
  const [warningCategory, setWarningCategory] = useState<WarningCategory | ''>('');
  const [comment, setComment] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStreetId) return;

    setIsSubmitting(true);
    const result = await onSubmitEvaluation(
      selectedStreetId,
      lighting,
      liveliness,
      comment,
      warningCategory ? warningCategory : undefined
    );
    setIsSubmitting(false);

    if (result.success) {
      setFeedback({ type: 'success', text: result.message });
      setComment('');
      setTimeout(() => {
        setFeedback(null);
      }, 4000);
    } else {
      setFeedback({ type: 'error', text: result.message });
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 pb-28 text-slate-100 space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
          <span className="text-[11px] uppercase font-bold tracking-widest text-cyan-400">
            Topluluk Katkısı
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
          Sokak Değerlendirmesi Yap
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Gönderdiğin değerlendirmeler ortak topluluk veritabanına kaydedilir ve diğer kullanıcıların rota skorlarını günceller.
        </p>
      </div>

      {/* Main Submission Form Card */}
      <div className="bg-navy-900 border border-navy-750 rounded-3xl p-5 sm:p-6 shadow-card-dark">
        {feedback && (
          <div
            className={`mb-4 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs ${feedback.type === 'success'
                ? 'bg-emerald-950/70 border border-emerald-500/50 text-emerald-200'
                : 'bg-rose-950/70 border border-rose-500/50 text-rose-200'
              }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Street Picker */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Sokak / Cadde Seçin
            </label>
            <select
              value={selectedStreetId}
              onChange={(e) => setSelectedStreetId(e.target.value)}
              className="w-full h-11 px-3 bg-navy-950 border border-navy-700 rounded-xl text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
            >
              {streets.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.neighborhood}) — {s.ratingCount} bildirim
                </option>
              ))}
            </select>
          </div>

          {/* Lighting Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-cyan-400" />
              <span>Aydınlatma Seviyesi</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setLighting('bright')}
                className={`py-3 px-2 rounded-2xl text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${lighting === 'bright'
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-glow-cyan'
                    : 'bg-navy-950/60 border-navy-800 text-slate-400 hover:bg-navy-800'
                  }`}
              >
                <span>💡 Aydınlık</span>
                <span className="text-[10px] font-normal opacity-80">Lambalar tam</span>
              </button>

              <button
                type="button"
                onClick={() => setLighting('moderate')}
                className={`py-3 px-2 rounded-2xl text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${lighting === 'moderate'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-400 shadow-glow-amber'
                    : 'bg-navy-950/60 border-navy-800 text-slate-400 hover:bg-navy-800'
                  }`}
              >
                <span>🌓 Orta</span>
                <span className="text-[10px] font-normal opacity-80">Kısmi gölgeli</span>
              </button>

              <button
                type="button"
                onClick={() => setLighting('dim')}
                className={`py-3 px-2 rounded-2xl text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${lighting === 'dim'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-400'
                    : 'bg-navy-950/60 border-navy-800 text-slate-400 hover:bg-navy-800'
                  }`}
              >
                <span>🌑 Karanlık</span>
                <span className="text-[10px] font-normal opacity-80">Işık yetersiz</span>
              </button>
            </div>
          </div>

          {/* Liveliness Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              <span>Sokak Canlılığı</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setLiveliness('busy')}
                className={`py-3 px-2 rounded-2xl text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${liveliness === 'busy'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400 shadow-glow-teal'
                    : 'bg-navy-950/60 border-navy-800 text-slate-400 hover:bg-navy-800'
                  }`}
              >
                <span>👥 İşlek</span>
                <span className="text-[10px] font-normal opacity-80">Yayalar / kafeler</span>
              </button>

              <button
                type="button"
                onClick={() => setLiveliness('moderate')}
                className={`py-3 px-2 rounded-2xl text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${liveliness === 'moderate'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-400 shadow-glow-amber'
                    : 'bg-navy-950/60 border-navy-800 text-slate-400 hover:bg-navy-800'
                  }`}
              >
                <span>🚶 Orta</span>
                <span className="text-[10px] font-normal opacity-80">Tek tük yaya</span>
              </button>

              <button
                type="button"
                onClick={() => setLiveliness('deserted')}
                className={`py-3 px-2 rounded-2xl text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${liveliness === 'deserted'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-400'
                    : 'bg-navy-950/60 border-navy-800 text-slate-400 hover:bg-navy-800'
                  }`}
              >
                <span>🍃 Issız</span>
                <span className="text-[10px] font-normal opacity-80">Tenha / sessiz</span>
              </button>
            </div>
          </div>

          {/* Warning Category Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span>Özel Durum Bildirimi (İsteğe Bağlı)</span>
            </label>
            <select
              value={warningCategory}
              onChange={(e) => setWarningCategory(e.target.value as WarningCategory | '')}
              className="w-full h-11 px-3 bg-navy-950 border border-navy-750 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="">Seçim yok (Genel Değerlendirme)</option>
              <option value="broken_light">💡 Sokak lambası çalışmıyor</option>
              <option value="dim_light">🌑 Yetersiz aydınlatma</option>
              <option value="roadwork">🚧 Yol çalışması var</option>
              <option value="closed_sidewalk">🚷 Kaldırım kapalı</option>
              <option value="deserted">🍃 Sokak çok ıssız</option>
              <option value="bright_positive">✨ Olumlu aydınlatma bildirimi</option>
            </select>
          </div>

          {/* Comment */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Kısa Açıklama (İsteğe Bağlı)
            </label>
            <textarea
              rows={2}
              maxLength={150}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Örn: Açık kafeler var, kaldırım ferah..."
              className="w-full px-3 py-2 bg-navy-950 border border-navy-700 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
            />
          </div>

          {/* Privacy & Anti-Spam Notice */}
          <div className="p-3 rounded-2xl bg-navy-950/80 border border-navy-800 text-[11px] text-slate-400 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Gizlilik Koruması:</strong> Ad, soyad veya kesin konum bilgileriniz asla saklanmaz. Her değerlendirme anonim olarak genel skoru ve uyarı katmanını günceller.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-brand-500 to-emerald-500 hover:from-brand-400 hover:to-emerald-400 text-navy-950 font-bold text-sm shadow-glow-cyan flex items-center justify-center gap-2 transition-transform active:scale-98 disabled:opacity-50"
          >
            <Send className="w-4 h-4 text-navy-950" />
            <span>{isSubmitting ? 'Kaydediliyor...' : 'Değerlendirmeyi Gönder'}</span>
          </button>
        </form>
      </div>

      {/* Live Recent Community Feed */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Son Topluluk Bildirimleri
            </h2>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">
            Kadıköy Bölgesi
          </span>
        </div>

        <div className="space-y-2.5">
          {evaluations.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-2xl bg-navy-900/70 border border-navy-800 text-xs text-slate-300 flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  {item.streetName}
                </span>
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {item.createdAt}
                </span>
              </div>

              <div className="flex items-center gap-2 text-[11px]">
                <span
                  className={`px-2 py-0.5 rounded-md font-medium ${item.lighting === 'bright'
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/25'
                      : item.lighting === 'moderate'
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/25'
                        : 'bg-rose-500/15 text-rose-300 border border-rose-500/25'
                    }`}
                >
                  {item.lighting === 'bright'
                    ? '💡 Aydınlık'
                    : item.lighting === 'moderate'
                      ? '🌓 Orta'
                      : '🌑 Karanlık'}
                </span>

                <span
                  className={`px-2 py-0.5 rounded-md font-medium ${item.liveliness === 'busy'
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25'
                      : item.liveliness === 'moderate'
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/25'
                        : 'bg-rose-500/15 text-rose-300 border border-rose-500/25'
                    }`}
                >
                  {item.liveliness === 'busy'
                    ? '👥 İşlek'
                    : item.liveliness === 'moderate'
                      ? '🚶 Orta'
                      : '🍃 Issız'}
                </span>

                {item.warningCategory && (
                  <span className="px-2 py-0.5 rounded-md font-medium bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    ⚠️ Özel Bildirim
                  </span>
                )}
              </div>

              {item.comment && (
                <p className="text-slate-400 mt-1 italic text-[11px] bg-navy-950/60 p-2 rounded-xl">
                  &quot;{item.comment}&quot;
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};