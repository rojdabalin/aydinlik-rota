import React from 'react';
import { BrandLogo } from './BrandLogo';
import { SlidersHorizontal, PhoneCall, HelpCircle } from 'lucide-react';

interface NavbarProps {
  onOpenSettings: () => void;
  onOpenEmergency: () => void;
  onOpenHelp: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSettings,
  onOpenEmergency,
  onOpenHelp,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full bg-navy-950/85 backdrop-blur-md border-b border-navy-800/80 px-3 py-2.5 sm:px-5 sm:py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Brand Left */}
        <div className="flex items-center gap-2.5 cursor-pointer">
          <BrandLogo size={34} />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-wider text-white text-base sm:text-lg leading-tight">
                AYDINLIK <span className="text-brand-400">ROTA</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                İstanbul · Pilot
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block truncate">
              Topluluk Destekli Gece Yürüyüş Navigasyonu
            </p>
          </div>
        </div>

        {/* Action Controls Right */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Emergency 112 Notice Button */}
          <button
            onClick={onOpenEmergency}
            title="112 Acil Yardım Bilgisi"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 transition-all active:scale-95"
          >
            <PhoneCall className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span className="hidden xs:inline">112 Acil</span>
          </button>

          {/* Algorithm Settings Button */}
          <button
            onClick={onOpenSettings}
            title="Rota Puanlama Ağırlıkları"
            className="p-2 rounded-xl bg-navy-800/80 hover:bg-navy-750 text-slate-300 hover:text-white border border-navy-700/60 transition-all active:scale-95"
          >
            <SlidersHorizontal className="w-4 h-4 text-brand-400" />
          </button>

          {/* Help / Guide Button */}
          <button
            onClick={onOpenHelp}
            title="Nasıl Çalışır?"
            className="p-2 rounded-xl bg-navy-800/80 hover:bg-navy-750 text-slate-300 hover:text-white border border-navy-700/60 transition-all active:scale-95"
          >
            <HelpCircle className="w-4 h-4 text-slate-300" />
          </button>
        </div>
      </div>
    </header>
  );
};

