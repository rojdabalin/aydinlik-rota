import { RouteOption, SharedJourney, JourneyStatus } from '../types';
import { supabase } from '../lib/supabase';

const STORAGE_KEY = 'aydinlik_rota_shared_journeys_v1';
const isClient = typeof window !== 'undefined';
let memoryJourneys: SharedJourney[] = [];

export function generateShareId(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let rand = '';
  for (let i = 0; i < 12; i++) {
    rand += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `ar-${Date.now().toString(36)}-${rand}`;
}

export class ShareService {
  static getAllSharedJourneys(): SharedJourney[] {
    if (!isClient) return memoryJourneys;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn('Could not read shared journeys from storage', e);
    }
    return memoryJourneys;
  }

  private static saveJourneys(journeys: SharedJourney[]): void {
    memoryJourneys = journeys;
    if (!isClient) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(journeys));
    } catch (e) {
      console.warn('Could not save shared journeys', e);
    }
  }

  static async createSharedJourney(
    originName: string,
    originCoord: [number, number],
    destinationName: string,
    destinationCoord: [number, number],
    route: RouteOption
  ): Promise<SharedJourney> {
    const id = generateShareId();
    const now = Date.now();
    const durationMins = route.durationMinutes;

    const arrivalDate = new Date(now + durationMins * 60000);
    const estimatedArrival = arrivalDate.toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const startedAt = new Date(now).toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const expiresAtMs = now + 2 * 60 * 60 * 1000;

    const journey: SharedJourney = {
      id,
      originName,
      originCoord,
      destinationName,
      destinationCoord,
      routeType: route.id,
      routeTitle: route.title,
      distanceMeters: route.distanceMeters,
      durationMinutes: durationMins,
      estimatedArrival,
      startedAt,
      timestamp: now,
      expiresAt: expiresAtMs,
      status: 'active',
      coordinates: route.coordinates,
      lightingScore: route.lightingScore,
      livelinessScore: route.livelinessScore,
      isRevoked: false,
      isSampleData: false,
    };

    try {
      const { error } = await supabase.from('shared_journeys').insert({
        id,
        origin_name: originName,
        destination_name: destinationName,
        origin_lat: originCoord[0],
        origin_lng: originCoord[1],
        destination_lat: destinationCoord[0],
        destination_lng: destinationCoord[1],
        route_type: route.id,
        route_title: route.title,
        distance_meters: Math.round(route.distanceMeters),
        duration_minutes: Math.round(durationMins),
        estimated_arrival: estimatedArrival,
        started_at: startedAt,
        status: 'active',
        coordinates: route.coordinates,
        lighting_score: Math.round(route.lightingScore),
        liveliness_score: Math.round(route.livelinessScore),
        is_revoked: false,
        expires_at: new Date(expiresAtMs).toISOString(),
      });

      if (error) console.error('Supabase shared_journeys insert error:', error);
    } catch (err) {
      console.error('Supabase connection error:', err);
    }

    const journeys = [journey, ...this.getAllSharedJourneys()];
    this.saveJourneys(journeys);

    return journey;
  }

  static async getSharedJourney(id: string): Promise<SharedJourney | null> {
    try {
      const { data, error } = await supabase
        .from('shared_journeys')
        .select('*')
        .eq('id', id)
        .single();

      if (data && !error) {
        const expiresAtMs = new Date(data.expires_at).getTime();
        let status: JourneyStatus = data.status;

        if (Date.now() > expiresAtMs && status === 'active') {
          status = 'expired';
        }
        if (data.is_revoked && status === 'active') {
          status = 'cancelled';
        }

        return {
          id: data.id,
          originName: data.origin_name,
          originCoord: [data.origin_lat, data.origin_lng],
          destinationName: data.destination_name,
          destinationCoord: [data.destination_lat, data.destination_lng],
          routeType: data.route_type,
          routeTitle: data.route_title,
          distanceMeters: data.distance_meters,
          durationMinutes: data.duration_minutes,
          estimatedArrival: data.estimated_arrival,
          startedAt: data.started_at,
          timestamp: new Date(data.created_at).getTime(),
          expiresAt: expiresAtMs,
          status,
          coordinates: data.coordinates,
          lightingScore: data.lighting_score,
          livelinessScore: data.liveliness_score,
          isRevoked: data.is_revoked,
          isSampleData: false,
        };
      }
    } catch (err) {
      console.warn('Supabase fetch fallback to local:', err);
    }

    const journeys = this.getAllSharedJourneys();
    const journey = journeys.find((j) => j.id === id);
    if (!journey) return null;

    if (Date.now() > journey.expiresAt && journey.status === 'active') {
      journey.status = 'expired';
    }
    if (journey.isRevoked && journey.status === 'active') {
      journey.status = 'cancelled';
    }
    return journey;
  }

  static async revokeSharedJourney(id: string): Promise<boolean> {
    try {
      await supabase
        .from('shared_journeys')
        .update({ is_revoked: true, status: 'cancelled' })
        .eq('id', id);
    } catch (err) {
      console.error('Supabase revoke error:', err);
    }

    const journeys = this.getAllSharedJourneys();
    const idx = journeys.findIndex((j) => j.id === id);
    if (idx !== -1) {
      journeys[idx].isRevoked = true;
      journeys[idx].status = 'cancelled';
      this.saveJourneys(journeys);
    }
    return true;
  }

  static async updateJourneyStatus(id: string, status: JourneyStatus): Promise<void> {
    try {
      await supabase
        .from('shared_journeys')
        .update({ status })
        .eq('id', id);
    } catch (err) {
      console.error('Supabase status update error:', err);
    }

    const journeys = this.getAllSharedJourneys();
    const idx = journeys.findIndex((j) => j.id === id);
    if (idx !== -1) {
      journeys[idx].status = status;
      this.saveJourneys(journeys);
    }
  }

  static getShareUrl(id: string): string {
    if (!isClient) return `/yolculuk/${id}`;
    const base = window.location.origin;
    return `${base}/yolculuk/${id}`;
  }

  static getWhatsAppMessage(journey: SharedJourney, shareUrl: string): string {
    return `Aydınlık Rota ile yürüyüşe başladım.

Başlangıç: ${journey.originName}
Varış: ${journey.destinationName}
Tahmini varış: ${journey.estimatedArrival}

Yolculuk bilgilerim:
${shareUrl}`;
  }
}