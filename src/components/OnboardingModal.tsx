import React, { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { Compass, Lightbulb, Users, ArrowRight, Check } from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onFinish: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onFinish,
}) => {
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen) return null;

  const slides = [
    {
      title: 'Geceleri yolunu daha bilinçli seç.',
      description:
        'Aydınlık Rota, sadece en kısa mesafeyi değil, gece saatlerinde kendini daha rahat ve güvende hissedeceğin alternatif yürüyüş güzergâhlarını gösterir.',
      icon: (
        <div className="w-16 h-16 rounded-3xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-glow-cyan mb-4">
          <Compass className="w-8 h-8" />
        </div>
      ),
      slogan: '"En kısa yol değil, kendini daha rahat hissedeceğin yol."',
    },
    {
      title: 'Aydınlık ve işlek sokakları keşfet.',
      description:
        'İyi aydınlatılmış caddeler, açık kafeler ve yaya canlılığı olan arterler rota motoru tarafından önceliklendirilir. Gece açık işletmeleri harita üzerinde anında gör.',
      icon: (
        <div className="w-16 h-16 rounded-3xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-glow-teal mb-4">
          <Lightbulb className="w-8 h-8" />
        </div>
      ),
      slogan: 'Harita üzerinde canlılık ve ışık katmanı',
    },
    {
      title: 'Sokakları değerlendir, topluluğa katkıda bulun.',
      description:
        'Yürüdüğün sokakların aydınlatma ve canlılık durumunu tek dokunuşla bildir. Pilot bildirimler yalnızca bu tarayıcıda saklanır; İstanbul geneli ortak veritabanı henüz yoktur.',
      icon: (
        <div className="w-16 h-16 rounded-3xl bg-brand-500/15 border border-brand-500/30 flex items-center justify-center text-brand-400 shadow-glow-cyan mb-4">
          <Users className="w-8 h-8" />
        </div>
      ),
      slogan: 'Kişisel veri yok, tam anonim katkı',
    },
  ];

  const handleNext = () => {
    if (currentStep < slides.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onFinish();
    }
  };

  const activeSlide = slides[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-navy-900 border border-navy-750 rounded-3xl p-6 sm:p-7 shadow-2xl text-slate-100 flex flex-col items-center text-center relative">
        {/* Skip button top right */}
        <button
          onClick={onFinish}
          className="absolute top-4 right-4 text-xs font-semibold text-slate-400 hover:text-white px-2 py-1 rounded-lg hover:bg-navy-800 transition-colors"
        >
          Atla
        </button>

        {/* Brand Logo Header */}
        <div className="mb-4">
          <BrandLogo size={42} />
        </div>

        {/* Dynamic Step Icon */}
        {activeSlide.icon}

        {/* Slide Title */}
        <h2 className="text-xl font-extrabold text-white leading-snug">
          {activeSlide.title}
        </h2>

        {/* Slide Description */}
        <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
          {activeSlide.description}
        </p>

        {/* Highlighted Slogan */}
        <div className="mt-4 px-3 py-1.5 rounded-full bg-navy-950/80 border border-navy-800 text-[11px] font-semibold text-cyan-300">
          {activeSlide.slogan}
        </div>

        {/* Dots indicator */}
        <div className="flex items-center gap-2 mt-6">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === currentStep
                  ? 'w-6 bg-cyan-400 shadow-glow-cyan'
                  : 'w-1.5 bg-navy-700'
              }`}
            />
          ))}
        </div>

        {/* Action Button: İlerle / Haritayı Aç */}
        <div className="w-full mt-6">
          <button
            onClick={handleNext}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-brand-500 to-emerald-500 hover:from-brand-400 hover:to-emerald-400 text-navy-950 font-bold text-sm shadow-glow-cyan flex items-center justify-center gap-2 transition-transform active:scale-98"
          >
            {currentStep === slides.length - 1 ? (
              <>
                <Check className="w-4 h-4 text-navy-950" />
                <span>Haritayı Aç</span>
              </>
            ) : (
              <>
                <span>Devam Et</span>
                <ArrowRight className="w-4 h-4 text-navy-950" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

