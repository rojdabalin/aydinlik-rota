import React, { useState } from 'react';
import { Navigation, ArrowUpDown, Sparkles, Search, MapPin } from 'lucide-react';
import { ISTANBUL_PRESETS } from '../data/istanbulPresets';

type Coord = [number, number];
type Place = { name: string; coordinate: Coord };
interface RoutePlannerProps {
  origin: Coord | null;
  originName: string;
  destination: Coord | null;
  destinationName: string;
  onSelectOrigin: (coord: Coord, name: string) => void;
  onSelectDestination: (coord: Coord, name: string) => void;
  onSwapLocations: () => void;
  onUseCurrentLocationForOrigin: () => void;
  onPickOnMap: (which: 'origin' | 'destination') => void;
  isLocating: boolean;
  onCalculateRoute: () => void;
  isCalculating: boolean;
}
export const RoutePlanner: React.FC<RoutePlannerProps> = (props) => {
  const [opened, setOpened] = useState<'origin' | 'destination' | null>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Place[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const toggle = (target: 'origin' | 'destination') => {
    setOpened(prev => prev === target ? null : target);
    setQuery(''); setResults([]); setMessage('');
  };
  const choose = (target: 'origin' | 'destination', coordinate: Coord, name: string) => {
    if (target === 'origin') props.onSelectOrigin(coordinate, name);
    else props.onSelectDestination(coordinate, name);
    setOpened(null);
  };
  const search = async () => {
    if (query.trim().length < 3) { setMessage('En az 3 karakter yaz.'); return; }
    setLoading(true); setMessage(''); setResults([]);
    try {
      const res = await fetch(`/api/places?q=${encodeURIComponent(query.trim())}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Arama yapılamadı.');
      setResults(json.results || []);
      if (!json.results?.length) setMessage('Sonuç bulunamadı. Haritadan nokta seçebilirsin.');
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Arama başarısız.');
    } finally { setLoading(false); }
  };
  const renderPlace = (target: 'origin' | 'destination', name: string, coord: Coord) => (
    <button key={`${target}-${name}`} type="button"
      onClick={() => choose(target, coord, name)}
      className="w-full px-3 py-2 text-left text-xs text-slate-200 hover:bg-navy-800 rounded-xl flex items-center gap-2">
      <MapPin className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
      <span className="truncate">{name}</span>
    </button>
  );
  const renderSelector = (target: 'origin' | 'destination') => (
    <div className="relative min-w-0">
      <div className="flex items-center h-10 bg-navy-900/80 border border-navy-750/70 rounded-xl px-3">
        <button type="button" onClick={() => toggle(target)} className="min-w-0 flex-1 h-full text-left text-xs sm:text-sm text-slate-200">
          <span className="block truncate">{target === 'origin' ? props.originName || 'Başlangıç seç' : props.destinationName || 'Varış noktası seç'}</span>
        </button>
        {target === 'origin' ? (
          <button type="button" onClick={props.onUseCurrentLocationForOrigin} title="GPS konumumu kullan" className="p-1 text-cyan-400">
            <Navigation className={`w-4 h-4 ${props.isLocating ? 'animate-spin' : ''}`} />
          </button>
        ) : <Search className="w-4 h-4 text-slate-400" />}
      </div>
      {opened === target && (
        <div className="absolute top-12 left-0 right-0 z-[1000] bg-navy-900 border border-navy-700 rounded-xl shadow-2xl p-2 max-h-80 overflow-auto">
          <div className="flex gap-1 mb-2">
            <input value={query} onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); search(); } }}
              placeholder="İstanbul'da adres / semt ara"
              aria-label="İstanbul'da adres veya semt ara"
              className="w-full min-w-0 rounded-lg bg-navy-950 p-2 text-xs text-white border border-navy-750" />
            <button type="button" onClick={search} disabled={loading} className="px-3 rounded-lg bg-cyan-600 text-white text-xs disabled:opacity-60">
              {loading ? '...' : 'Ara'}
            </button>
          </div>
          <button type="button" onClick={() => { props.onPickOnMap(target); setOpened(null); }}
            className="w-full flex gap-2 items-center p-2 rounded-lg text-cyan-300 bg-cyan-950/40 text-xs text-left mb-2">
            <MapPin className="w-4 h-4" /> Haritaya dokunarak seç
          </button>
          {target === 'origin' && (
            <button type="button" onClick={() => { props.onUseCurrentLocationForOrigin(); setOpened(null); }}
              className="w-full flex gap-2 items-center p-2 text-xs text-cyan-300 text-left">
              <Navigation className="w-4 h-4" /> GPS konumumu kullan
            </button>
          )}
          {message && <p role="status" className="text-xs text-amber-300 p-2">{message}</p>}
          {results.map((p) => renderPlace(target, p.name, p.coordinate))}
          <div className="text-[10px] text-slate-400 mt-2 px-2">Örnek İstanbul noktaları · Arama: © OpenStreetMap / Nominatim</div>
          {ISTANBUL_PRESETS.map((p) => renderPlace(target, `${p.name} · ${p.district}`, p.coordinates))}
        </div>
      )}
    </div>
  );
  return (
    <div className="w-full bg-navy-950/90 backdrop-blur-md border border-navy-800/80 rounded-3xl p-3 sm:p-4 shadow-card-dark">
      <div className="flex gap-2 items-center">
        <div className="flex flex-col items-center gap-4 w-4 shrink-0">
          <div className="w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-cyan-500/20" />
          <div className="w-0.5 h-4 bg-cyan-400/60" />
          <div className="w-3 h-3 rounded bg-emerald-400 ring-4 ring-emerald-500/20" />
        </div>
        <div className="min-w-0 flex-1 flex flex-col gap-2">
          {renderSelector('origin')}
          {renderSelector('destination')}
        </div>
        <button type="button" onClick={props.onSwapLocations} title="Başlangıç ve varışı değiştir" className="w-9 h-9 rounded-xl bg-navy-850 border border-navy-750 flex items-center justify-center text-white">
          <ArrowUpDown className="w-4 h-4" />
        </button>
      </div>
      <div className="flex items-center gap-2 overflow-x-auto mt-3 pb-1">
        <span className="text-[10px] uppercase whitespace-nowrap text-slate-400">Hızlı Seç:</span>
        {ISTANBUL_PRESETS.slice(0, 7).map((p) => (
          <button key={p.id} type="button" onClick={() => props.onSelectDestination(p.coordinates, p.name)}
            className="text-[11px] whitespace-nowrap px-2 py-1 bg-navy-900 hover:bg-navy-800 border border-navy-800 rounded-lg text-slate-200">{p.name}</button>
        ))}
      </div>
      <button type="button" onClick={props.onCalculateRoute} disabled={props.isCalculating || !props.origin || !props.destination}
        className="w-full mt-3 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-navy-950 font-bold text-sm disabled:opacity-50 flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4" />{props.isCalculating ? 'Yaya rotası hesaplanıyor...' : 'Yaya Rotası Oluştur'}
      </button>
      <p className="text-[10px] text-slate-400 mt-2">İstanbul genelinde arama, GPS ve haritadan seçim · Rotalar yaya ağına dayanır, güvenlik garantisi vermez.</p>
    </div>
  );
};
