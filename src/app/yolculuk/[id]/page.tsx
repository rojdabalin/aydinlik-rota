'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  Clock,
  Compass,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Lightbulb,
} from 'lucide-react';
import { BrandLogo } from '../../../components/BrandLogo';
import { MapWrapper } from '../../../components/MapWrapper';
import { ShareService } from '../../../services/shareService';
import { SharedJourney } from '../../../types';

export default function SharedJourneyPage() {
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : '';

  const [journey, setJourney] = useState<SharedJourney | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    ShareService.getSharedJourney(id).then((found) => {
      if (isMounted) {
        setJourney(found);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const formatDistance = (meters: number) => {
    if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
    return `${meters} metre`;
  };

  if (loading) {
    return (
      <div className="w-full h-full min-h-screen bg-navy-950 flex flex-col items-center justify-center p-4 text-slate-300">
        <div className="w-10 h-10 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin mb-3"></div>
        <span className="text-xs font-semibold">Yolculuk bilgileri yükleniyor...</span>
      </div>
    );
  }

  if (!journey) {
    return (
      <div className="w-full h-full min-h-screen bg-navy-950 flex flex-col items-center justify-center p-4 text-slate-300 text-center">
        <BrandLogo size={48} className="mb-4" />
        <h1 className="text-xl font-bold text-white mb-2">Yolculuk Bulunamadı</h1>
        <p className="text-xs text-slate-400 max-w-sm mb-6 leading-relaxed">
          Bu paylaşım bağlantısı geçersiz, süresi dolmuş veya oluşturan kişi tarafından iptal edilmiş olabilir.
        </p>
        <Link
          href="/"
          className="px-5 py-2.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-glow-cyan"
        >
          <span>Aydınlık Rota&apos;ya Git</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  const isExpired = journey.status === 'expired' || Date.now() > journey.expiresAt;
  const isCancelled = journey.isRevoked || journey.status === 'cancelled';
  const isCompleted = journey.status === 'completed';
  const isActive = !isExpired && !isCancelled && !isCompleted;

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-30 w-full bg-navy-950/85 backdrop-blur-md border-b border-navy-800/80 px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <BrandLogo size={32} />
          <div>
            <span className="font-extrabold tracking-wider text-white text-base leading-tight">
              AYDINLIK <span className="text-brand-400">ROTA</span>
            </span>
            <span className="text-[10px] text-slate-400 block">
              Paylaşılan Yolculuk Bilgisi
            </span>
          </div>
        </Link>

        <Link
          href="/"
          className="px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 text-xs font-semibold flex items-center gap-1 transition-all"
        >
          <span>Haritayı Aç</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-3xl w-full mx-auto p-4 space-y-4 pb-12">
        {/* Status Alert Banner */}
        {isActive && (
          <div className="p-3.5 rounded-2xl bg-cyan-950/70 border border-cyan-500/40 flex items-center justify-between text-xs text-cyan-200">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
              <span className="font-bold">Yürüyüş Devam Ediyor</span>
            </div>
            <span className="text-[11px] font-mono text-cyan-300 bg-navy-900/80 px-2 py-0.5 rounded-md">
              Tahmini Varış: {journey.estimatedArrival}
            </span>
          </div>
        )}

        {isCompleted && (
          <div className="p-3.5 rounded-2xl bg-emerald-950/70 border border-emerald-500/40 flex items-center gap-2 text-xs text-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-bold">Yolculuk Başarıyla Tamamlandı</span>
          </div>
        )}

        {isCancelled && (
          <div className="p-3.5 rounded-2xl bg-rose-950/70 border border-rose-500/40 flex items-center gap-2 text-xs text-rose-200">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>Bu yolculuk paylaşımı kullanıcı tarafından durdurulmuştur.</span>
          </div>
        )}

        {isExpired && !isCancelled && (
          <div className="p-3.5 rounded-2xl bg-amber-950/70 border border-amber-500/40 flex items-center gap-2 text-xs text-amber-200">
            <Clock className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Bu paylaşım bağlantısının 2 saatlik süresi dolmuştur.</span>
          </div>
        )}

        {/* Route Details Card */}
        <div className="p-5 rounded-3xl bg-navy-900 border border-navy-750 shadow-card-dark space-y-4">
          <div className="flex items-center justify-between border-b border-navy-800 pb-3">
            <div>
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Seçilen Güzergâh
              </span>
              <h2 className="text-lg font-bold text-white mt-0.5">
                {journey.routeTitle}
              </h2>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block uppercase font-semibold">
                Başlangıç Saati
              </span>
              <span className="text-xs font-mono font-bold text-white">
                {journey.startedAt}
              </span>
            </div>
          </div>

          {/* Points */}
          <div className="space-y-2 text-xs text-slate-200">
            <div className="flex items-start gap-2.5">
              <div className="w-3 h-3 rounded-full bg-cyan-400 mt-0.5 shrink-0 ring-4 ring-cyan-500/20"></div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                  Başlangıç Noktası
                </span>
                <span className="text-sm font-semibold text-white">
                  {journey.originName}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="w-3 h-3 rounded-sm bg-emerald-400 mt-0.5 shrink-0 ring-4 ring-emerald-500/20"></div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                  Varış Noktası
                </span>
                <span className="text-sm font-semibold text-white">
                  {journey.destinationName}
                </span>
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-navy-800 text-center">
            <div className="p-2.5 rounded-2xl bg-navy-950/80 border border-navy-850">
              <div className="text-[10px] text-slate-400 flex items-center justify-center gap-1 mb-0.5">
                <Clock className="w-3 h-3" /> Süre
              </div>
              <div className="text-sm font-extrabold text-white">
                {journey.durationMinutes} dk
              </div>
            </div>

            <div className="p-2.5 rounded-2xl bg-navy-950/80 border border-navy-850">
              <div className="text-[10px] text-slate-400 flex items-center justify-center gap-1 mb-0.5">
                <Compass className="w-3 h-3" /> Mesafe
              </div>
              <div className="text-sm font-extrabold text-white">
                {formatDistance(journey.distanceMeters)}
              </div>
            </div>

            <div className="p-2.5 rounded-2xl bg-navy-950/80 border border-navy-850">
              <div className="text-[10px] text-slate-400 flex items-center justify-center gap-1 mb-0.5">
                <Lightbulb className="w-3 h-3 text-cyan-400" /> Aydınlatma
              </div>
              <div className="text-sm font-extrabold text-cyan-300">
                {journey.lightingScore >= 0 ? `%${journey.lightingScore}` : 'Veri yok'}
              </div>
            </div>
          </div>
        </div>

        {/* Route Map Preview */}
        <div className="w-full h-80 rounded-3xl overflow-hidden border border-navy-750 shadow-card-dark relative">
          <MapWrapper
            center={journey.originCoord}
            zoom={15}
            origin={journey.originCoord}
            destination={journey.destinationCoord}
            userLocation={null}
            selectedRoute={{
              id: journey.routeType,
              title: journey.routeTitle,
              subtitle: '',
              description: '',
              recommendationReason: '',
              distanceMeters: journey.distanceMeters,
              durationMinutes: journey.durationMinutes,
              coordinates: journey.coordinates,
              segments: [],
              lightingScore: journey.lightingScore,
              livelinessScore: journey.livelinessScore,
              safetyPerceptionScore: -1,
              diffMinutes: 0,
              diffMeters: 0,
              isAlternativeIdentical: false,
              routingProvider: 'valhalla',
              isDemoMode: false,
            }}
            alternativeRoutes={[]}
            streets={[]}
            businesses={[]}
            helpPoints={[]}
            communityWarnings={[]}
            showStreetLayer={false}
            showBusinessLayer={false}
            showHelpPointsLayer={false}
            showWarningsLayer={false}
            onSelectStreet={() => { }}
            onSelectBusiness={() => { }}
            onSelectHelpPoint={() => { }}
            onSelectWarning={() => { }}
          />
        </div>

        {/* Privacy Note */}
        <div className="p-4 rounded-2xl bg-navy-950/70 border border-navy-800 text-xs text-slate-400 leading-relaxed flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <p>
            <strong>Gizlilik Koruması:</strong> Bu sayfa yalnızca kullanıcının yürüdüğü başlangıç/varış noktalarını ve tahmini süreyi gösterir. Canlı GPS takibi veya konum geçmişi kaydı yapılmamaktadır.
          </p>
        </div>

        {/* Call to action */}
        <div className="pt-2 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-500 to-emerald-500 hover:from-brand-400 hover:to-emerald-400 text-navy-950 font-bold text-xs sm:text-sm shadow-glow-cyan transition-transform active:scale-98"
          >
            <span>Aydınlık Rota ile Kendi Rotanı Çiz</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}