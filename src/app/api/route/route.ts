import { NextRequest, NextResponse } from 'next/server';
import { isIstanbulCoordinate, parseValhallaRoutes } from '../../../services/valhallaParser';

export const runtime = 'nodejs';

// Prototip: FOSSGIS Valhalla demo service; production requires a managed/self-hosted instance.
type Coordinate = [number, number];
const ROUTER_URL = process.env.VALHALLA_URL || 'https://valhalla1.openstreetmap.de/route';
const cache = new Map<string, { at: number; routes: unknown[] }>();

export async function POST(req: NextRequest) {
  try {
    const input = await req.json();
    if (!isIstanbulCoordinate(input?.origin) || !isIstanbulCoordinate(input?.destination)) {
      return NextResponse.json({ error: 'İstanbul içinde geçerli iki konum seçin.' }, { status: 400 });
    }
    const origin = input.origin as Coordinate;
    const destination = input.destination as Coordinate;
    const distance = Math.hypot((origin[0] - destination[0]) * 111000, (origin[1] - destination[1]) * 84000);
    if (distance < 30) {
      return NextResponse.json({ error: 'Başlangıç ile varış noktası birbirinden farklı olmalı.' }, { status: 400 });
    }
    const key = JSON.stringify([origin, destination]);
    const cached = cache.get(key);
    if (cached && Date.now() - cached.at < 10 * 60 * 1000) {
      return NextResponse.json({ routes: cached.routes, source: 'valhalla-pedestrian' });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    let response: Response;
    try {
      response = await fetch(ROUTER_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Id': 'aydinlik-rota-educational-prototype',
        },
        body: JSON.stringify({
          locations: [
            { lat: origin[0], lon: origin[1], type: 'break' },
            { lat: destination[0], lon: destination[1], type: 'break' },
          ],
          costing: 'pedestrian',
          format: 'osrm',
          shape_format: 'geojson',
          alternates: 2,
          language: 'tr-TR',
          units: 'km',
        }),
        signal: controller.signal,
        cache: 'no-store',
      });
    } finally {
      clearTimeout(timeout);
    }
    if (!response.ok) {
      const code = response.status === 429 ? 503 : 502;
      return NextResponse.json({ error: response.status === 429 ? 'Rota servisi yoğun. Biraz sonra tekrar deneyin.' : 'Yaya yolu bulunamadı veya rota servisi şu anda yanıt vermiyor.' }, { status: code });
    }
    const json: unknown = await response.json();
    const routes = parseValhallaRoutes(json, origin, destination);
    if (!routes.length) {
      return NextResponse.json({ error: 'Bu iki konum arasında doğrulanmış bir yaya güzergâhı bulunamadı. Düz çizgi rota gösterilmeyecek.' }, { status: 422 });
    }
    if (cache.size > 100) cache.clear();
    cache.set(key, { at: Date.now(), routes });
    return NextResponse.json({ routes, source: 'valhalla-pedestrian' });
  } catch (error) {
    console.error('Pedestrian route provider:', error);
    return NextResponse.json({ error: 'Yaya rota hizmetine ulaşılamıyor. İnternet bağlantısını kontrol edip yeniden deneyin.' }, { status: 503 });
  }
}

