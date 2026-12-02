import React, { useState } from 'react';
import { X, Sliders, RotateCcw, Check, Info } from 'lucide-react';
import { AlgorithmWeights } from '../types';
import { DEFAULT_WEIGHTS } from '../services/routeService';

interface AlgorithmSettingsModalProps {
  weights: AlgorithmWeights;
  onSaveWeights: (weights: AlgorithmWeights) => void;
  onClose: () => void;
}

export const AlgorithmSettingsModal: React.FC<AlgorithmSettingsModalProps> = ({
  weights,
  onSaveWeights,
  onClose,
}) => {
  const [lighting, setLighting] = useState(Math.round(weights.lighting * 100));
  const [liveliness, setLiveliness] = useState(Math.round(weights.liveliness * 100));
  const [distance, setDistance] = useState(Math.round(weights.distance * 100));

  const total = lighting + liveliness + distance;

  const handleReset = () => {
    setLighting(Math.round(DEFAULT_WEIGHTS.lighting * 100));
    setLiveliness(Math.round(DEFAULT_WEIGHTS.liveliness * 100));
    setDistance(Math.round(DEFAULT_WEIGHTS.distance * 100));
  };

  const handleSave = () => {
    // Normalize if not exactly 100
    const factor = total > 0 ? 100 / total : 1;
    const normLighting = Number(((lighting * factor) / 100).toFixed(2));
    const normLiveliness = Number(((liveliness * factor) / 100).toFixed(2));
    const normDistance = Number((1 - normLighting - normLiveliness).toFixed(2));

    onSaveWeights({
      lighting: normLighting,
      liveliness: normLiveliness,
      distance: normDistance,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-navy-900 border border-navy-750 rounded-3xl p-5 sm:p-6 shadow-2xl text-slate-100 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-navy-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              Rota Puanlama Motoru
            </h3>
            <p className="text-xs text-slate-400">
              Algoritma ağırlıklarını özelleştirin
            </p>
          </div>
        </div>

        {/* Info callout */}
        <div className="mt-4 p-3 rounded-2xl bg-navy-950/70 border border-navy-800 text-xs text-slate-300 leading-relaxed flex items-start gap-2">
          <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <p>
            Aydınlık Rota, sokakları değerlendirirken aydınlatma, canlılık ve mesafe oranlarını bu formüle göre hesaplar.
          </p>
        </div>

        {/* Sliders */}
        <div className="mt-4 space-y-4">
          {/* Aydınlatma */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold mb-1">
              <span className="text-cyan-300">Aydınlatma Seviyesi</span>
              <span className="text-white font-mono font-bold">%{lighting}</span>
            </div>
            <input
              type="range"
              min="10"
              max="70"
              value={lighting}
              onChange={(e) => setLighting(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Canlılık */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold mb-1">
              <span className="text-emerald-300">Sokak Canlılığı</span>
              <span className="text-white font-mono font-bold">%{liveliness}</span>
            </div>
            <input
              type="range"
              min="10"
              max="70"
              value={liveliness}
              onChange={(e) => setLiveliness(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          {/* Mesafe */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold mb-1">
              <span className="text-amber-300">Mesafe Avantajı</span>
              <span className="text-white font-mono font-bold">%{distance}</span>
            </div>
            <input
              type="range"
              min="10"
              max="60"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Total Ratio Indicator */}
        <div className="mt-3 text-right text-[11px] text-slate-400">
          Toplam Ağırlık: <span className="font-mono text-white font-bold">%{total}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 mt-5">
          <button
            onClick={handleReset}
            className="flex-1 py-2.5 px-3 rounded-xl bg-navy-800 hover:bg-navy-750 text-slate-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Varsayılana Dön (%40-%35-%25)</span>
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2.5 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-navy-950 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-glow-cyan"
          >
            <Check className="w-4 h-4" />
            <span>Kaydet & Uygula</span>
          </button>
        </div>
      </div>
    </div>
  );
};

