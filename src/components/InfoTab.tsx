import React from 'react';
import { BrandLogo } from './BrandLogo';
import {
  ShieldAlert,
  Lightbulb,
  Compass,
  Users,
  Database,
  Lock,
  PhoneCall,
  RotateCcw,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { StorageService } from '../services/storageService';

interface InfoTabProps {
  onResetDemo: () => void;
  onOpenSettings: () => void;
}

export const InfoTab: React.FC<InfoTabProps> = ({
  onResetDemo,
  onOpenSettings,
}) => {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 pb-28 text-slate-100 space-y-6 animate-fade-in">
      {/* Brand Hero Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-navy-900 to-navy-950 border border-navy-800 shadow-card-dark text-center flex flex-col items-center">
        <BrandLogo size={52} className="mb-3" />
        <h1 className="text-2xl font-black tracking-wide text-white">
          AYDINLIK <span className="text-brand-400">ROTA</span>
        </h1>
        <p className="mt-2 text-sm font-semibold text-cyan-300 italic">
          "En kısa yol değil, kendini daha rahat hissedeceğin yol."
        </p>
        <p className="mt-3 text-xs text-slate-300 max-w-lg leading-relaxed">
          Gece yalnız yürüyen üniversite öğrencileri ve kent sakinleri için geliştirilen, topluluk değerlendirmeleriyle yüksek ışıklı ve canlı arterleri tercih eden akıllı yürüyüş navigasyonu.
        </p>
      </div>

      {/* Mandatory Safety & Legal Warning */}
      <div className="p-5 rounded-3xl bg-amber-500/10 border border-amber-500/30 text-amber-200">
        <div className="flex items-center gap-2.5 mb-2 text-amber-400 font-bold text-sm">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>Güvenlik ve Sorumluluk Beyanı</span>
        </div>
        <p className="text-xs text-amber-200/90 leading-relaxed">
          Aydınlık Rota hiçbir sokağın <strong>kesin güvenli olduğunu garanti etmez</strong>.
          İstanbul genelinde yaya rotaları OpenStreetMap üzerinden hesaplanır. Kadıköy örnek değerlendirmeleri yalnızca pilot veridir; diğer sokakların aydınlatma ve canlılık durumu bilinmeyebilir. Güncel sokak koşulları, hava durumu veya belediye çalışmaları nedeniyle anlık olarak değişebilir.
        </p>
      </div>

      {/* How it works & Algorithm */}
      <div className="p-5 rounded-3xl bg-navy-900/80 border border-navy-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-bold text-white">
              Rota Puanlama Mantığı
            </h2>
          </div>
          <button
            onClick={onOpenSettings}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 underline"
          >
            Ağırlıkları Düzenle
          </button>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Uygulama İstanbul genelinde mevcut yaya yolları üzerinden rota hesaplar; rota servisi sunarsa gerçek alternatifler listelenir. <strong>Aydınlık/işlek sıralaması</strong> yeterli ve güvenilir sokak verisi oluşana kadar yapılmaz. Aşağıdaki ağırlıklar pilot puanlama yaklaşımını açıklar.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-3 rounded-2xl bg-navy-950/80 border border-navy-800">
            <div className="text-xs font-bold text-cyan-400 flex items-center gap-1.5 mb-1">
              <Lightbulb className="w-4 h-4" /> %40 Aydınlatma
            </div>
            <p className="text-[11px] text-slate-400">
              Sokak lambalarının çalışması, dükkan ışıkları ve görünürlük.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-navy-950/80 border border-navy-800">
            <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 mb-1">
              <Users className="w-4 h-4" /> %35 Canlılık
            </div>
            <p className="text-[11px] text-slate-400">
              Yaya trafiği, açık mekanlar ve sokaktaki sosyal hareketlilik.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-navy-950/80 border border-navy-800">
            <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5 mb-1">
              <Compass className="w-4 h-4" /> %25 Mesafe
            </div>
            <p className="text-[11px] text-slate-400">
              Yürüyüş mesafesinin makul sürede tutulması (optimum güzergâh).
            </p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-navy-950/50 border border-navy-800 text-[11px] text-slate-400">
          * Değerlendirmesi olmayan sokaklar otomatik olarak tehlikeli kabul edilmez; <em>"Yeterli veri yok"</em> olarak işaretlenir. Sponsorlu işletmeler rota puanlamasını asla etkilemez.
        </div>
      </div>

      {/* Privacy & KVKK Principles */}
      <div className="p-5 rounded-3xl bg-navy-900/80 border border-navy-800 space-y-3">
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-emerald-400" />
          <h2 className="text-base font-bold text-white">
            Gizlilik ve KVKK Uyumluluğu
          </h2>
        </div>
        <ul className="space-y-2 text-xs text-slate-300">
          <li className="flex items-start gap-2">
            <span className="text-emerald-400 font-bold">•</span>
            <span>
              <strong>Konum Geçmişi Saklanmaz:</strong> Konum veriniz yalnızca o an haritada size en yakın sokağı bulmak için anlık kullanılır, sunuculara veya geçmişe kaydedilmez.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-400 font-bold">•</span>
            <span>
              <strong>Anonim Bildirim:</strong> Sokak değerlendirmesi yaparken ad, e-posta veya kimlik talep edilmez.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-400 font-bold">•</span>
            <span>
              <strong>Spam Koruması:</strong> Kötü niyetli değerlendirmeleri önlemek için istemci tarafında 5 dakikalık hız sınırlaması uygulanır.
            </span>
          </li>
        </ul>
      </div>

      {/* Emergency Notice */}
      <div className="p-5 rounded-3xl bg-rose-500/10 border border-rose-500/30 text-rose-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm mb-1">
            <PhoneCall className="w-4 h-4 animate-pulse" />
            <span>Acil Durumlarda: 112</span>
          </div>
          <p className="text-xs text-rose-200/90 leading-relaxed">
            Şüpheli bir durum veya acil ihtiyaç halinde 112 Acil Çağrı Merkezi'ni arayınız.
          </p>
        </div>
        <a
          href="tel:112"
          className="px-4 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs whitespace-nowrap shadow-lg transition-colors"
        >
          112'yi Ara
        </a>
      </div>

      {/* Database & Architecture Note */}
      <div className="p-5 rounded-3xl bg-navy-900/80 border border-navy-800 space-y-3">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-brand-400" />
          <h2 className="text-base font-bold text-white">
            Mimari ve Supabase Hazırlığı
          </h2>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Bu MVP prototipinde veriler <strong>LocalStorage</strong> ve dahili Kadıköy yaya ağı üzerinde çalışmaktadır. Gerçek veritabanına geçiş için PostgreSQL tabloları, RLS güvenlik kuralları ve indeksler <code className="text-cyan-300 bg-navy-950 px-1.5 py-0.5 rounded">supabase/schema.sql</code> dosyasında eksiksiz olarak hazırlanmıştır.
        </p>

        <div className="pt-2">
          <button
            onClick={onResetDemo}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-navy-850 hover:bg-navy-800 border border-navy-700 text-xs font-semibold text-slate-300 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            <span>Örnek Demo Verilerini Sıfırla</span>
          </button>
        </div>
      </div>
    </div>
  );
};

