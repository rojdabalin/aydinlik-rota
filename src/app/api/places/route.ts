import { NextRequest, NextResponse } from 'next/server';
export const runtime = 'nodejs';

let lastRequest = 0;
const cache = new Map<string, { at: number; data: unknown }>();

export async function GET(req: NextRequest) {
  const q = new URL(req.url).searchParams.get('q')?.trim() ?? '';
  if (q.length < 3 || q.length > 100) {
    return NextResponse.json({ error: 'En az 3 karakterlik bir adres veya mekân yazın.' }, { status: 400 });
  }
  const key = q.toLocaleLowerCase('tr-TR');
  const cached = cache.get(key);
  if (cached && Date.now() - cached.at < 60 * 60 * 1000) return NextResponse.json({ results: cached.data });

  // Public Nominatim disallows live autocomplete. Only user-submitted searches,
  // with a maximum of 1 req/sec per server process. For production use a hosted geocoder.
  if (Date.now() - lastRequest < 1200) {
    return NextResponse.json({ error: 'Aramalar arasında kısa bir süre bırakıp yeniden deneyin.' }, { status: 429 });
  }
  lastRequest = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const url = new URL('https://nominatim.openstreetmap.org/search');
    url.searchParams.set('q', q);
    url.searchParams.set('format', 'jsonv2');
    url.searchParams.set('limit', '7');
    url.searchParams.set('countrycodes', 'tr');
    url.searchParams.set('viewbox', '28.10,41.65,30.20,40.70');
    url.searchParams.set('bounded', '1');
    url.searchParams.set('accept-language', 'tr');
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'AydinlikRotaEducationalPrototype/0.2 (manual search)', 'Accept-Language': 'tr' },
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`Geocoder HTTP ${res.status}`);
    const data = await res.json();
    const results = (Array.isArray(data) ? data : []).map((p: any) => ({
      name: String(p.display_name || '').slice(0, 180),
      coordinate: [Number(p.lat), Number(p.lon)] as [number, number],
    })).filter((p: {coordinate:[number,number]}) => p.coordinate.every(Number.isFinite));
    if (cache.size > 200) cache.clear();
    cache.set(key, { at: Date.now(), data: results });
    return NextResponse.json({ results, attribution: '© OpenStreetMap contributors / Nominatim' });
  } catch (e) {
    console.error('Place search failed', e);
    return NextResponse.json({ error: 'Adres arama hizmetine ulaşılamıyor. Haritadan nokta seçebilirsiniz.' }, { status: 503 });
  } finally { clearTimeout(timer); }
}
