import {
  AlgorithmWeights,
  Business,
  CommunityWarning,
  Street,
  StreetEvaluation,
  TripEvaluation,
  WarningCategory,
} from '../types';
import {
  INITIAL_STREETS,
  INITIAL_EVALUATIONS,
  NIGHT_BUSINESSES,
  INITIAL_WARNINGS,
} from '../data/kadikoyData';
import { DEFAULT_WEIGHTS } from './routeService';
import { supabase } from '../lib/supabase';

const STORAGE_KEYS = {
  STREETS: 'aydinlik_rota_streets_v1',
  EVALUATIONS: 'aydinlik_rota_evaluations_v1',
  TRIP_EVALUATIONS: 'aydinlik_rota_trip_evaluations_v1',
  WARNINGS: 'aydinlik_rota_warnings_v1',
  WEIGHTS: 'aydinlik_rota_algorithm_weights_v1',
  ONBOARDING_SEEN: 'aydinlik_rota_onboarding_seen_v1',
  LAST_REPORTS: 'aydinlik_rota_user_last_reports_v1',
  EVALUATED_TRIPS: 'aydinlik_rota_evaluated_trips_v1',
};

const WARNING_CATEGORY_LABELS: Record<WarningCategory, string> = {
  broken_light: 'Sokak lambası çalışmıyor',
  dim_light: 'Yetersiz aydınlatma',
  roadwork: 'Yol çalışması var',
  closed_sidewalk: 'Kaldırım kapalı',
  deserted: 'Sokak çok ıssız',
  bright_positive: 'Olumlu aydınlatma bildirimi',
};

const isClient = typeof window !== 'undefined';

let memoryStreets: Street[] = INITIAL_STREETS;
let memoryEvaluations: StreetEvaluation[] = INITIAL_EVALUATIONS;
let memoryWarnings: CommunityWarning[] = INITIAL_WARNINGS;
let memoryTripEvaluations: TripEvaluation[] = [];
let memoryEvaluatedTrips: Record<string, boolean> = {};

export class StorageService {
  static getStreets(): Street[] {
    if (!isClient) return memoryStreets;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STREETS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not read streets from localStorage', e);
    }
    return memoryStreets;
  }

  static saveStreets(streets: Street[]): void {
    memoryStreets = streets;
    if (!isClient) return;
    try {
      localStorage.setItem(STORAGE_KEYS.STREETS, JSON.stringify(streets));
    } catch (e) {
      console.warn('Could not save streets to localStorage', e);
    }
  }

  static getEvaluations(): StreetEvaluation[] {
    if (!isClient) return memoryEvaluations;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.EVALUATIONS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not read evaluations from localStorage', e);
    }
    return memoryEvaluations;
  }

  static async syncFromSupabase(): Promise<{
    streets: Street[];
    warnings: CommunityWarning[];
    evaluations: StreetEvaluation[];
  }> {
    try {
      const [streetsRes, warningsRes, evalsRes] = await Promise.all([
        supabase.from('streets').select('*').eq('is_active', true),
        supabase
          .from('community_warnings')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false }),
        supabase
          .from('street_evaluations')
          .select('*')
          .eq('is_approved', true)
          .order('created_at', { ascending: false })
          .limit(50),
      ]);

      let streets = this.getStreets();
      if (streetsRes.data && streetsRes.data.length > 0) {
        const dbMap = new Map(streetsRes.data.map((s) => [s.id, s]));
        streets = streets.map((localS) => {
          const dbS = dbMap.get(localS.id);
          if (!dbS) return localS;
          return {
            ...localS,
            lightingStatus: dbS.lighting_status,
            lightingScore: Number(dbS.lighting_score),
            livelinessStatus: dbS.liveliness_status,
            livelinessScore: Number(dbS.liveliness_score),
            ratingCount: dbS.rating_count,
            isSufficientData: dbS.is_sufficient_data,
          };
        });
        this.saveStreets(streets);
      }

      let warnings = this.getWarnings();
      if (warningsRes.data && warningsRes.data.length > 0) {
        const dbWarnings: CommunityWarning[] = warningsRes.data.map((w) => ({
          id: w.id,
          category: w.category as WarningCategory,
          categoryLabel: WARNING_CATEGORY_LABELS[w.category as WarningCategory] || 'Uyarı',
          streetName: w.street_name,
          coordinates: [w.latitude, w.longitude],
          description: w.description || undefined,
          createdAt: new Date(w.created_at).toLocaleTimeString('tr-TR', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          timestamp: new Date(w.created_at).getTime(),
          confirmationsCount: w.confirmations_count,
          isVerified: w.is_verified,
          isSampleData: false,
        }));
        const dbIds = new Set(dbWarnings.map((w) => w.id));
        warnings = [...dbWarnings, ...warnings.filter((w) => w.isSampleData && !dbIds.has(w.id))];
        memoryWarnings = warnings;
        if (isClient) {
          localStorage.setItem(STORAGE_KEYS.WARNINGS, JSON.stringify(warnings));
        }
      }

      let evaluations = this.getEvaluations();
      if (evalsRes.data && evalsRes.data.length > 0) {
        const streetNameMap = new Map(streets.map((s) => [s.id, s.name]));
        const dbEvals: StreetEvaluation[] = evalsRes.data.map((ev) => ({
          id: ev.id,
          streetId: ev.street_id,
          streetName: streetNameMap.get(ev.street_id) || 'Sokak',
          lighting: ev.lighting,
          liveliness: ev.liveliness,
          warningCategory: ev.warning_category || undefined,
          comment: ev.comment || undefined,
          createdAt: new Date(ev.created_at).toLocaleTimeString('tr-TR', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          timestamp: new Date(ev.created_at).getTime(),
          isSampleData: false,
        }));
        evaluations = [...dbEvals, ...evaluations.filter((e) => e.isSampleData)];
        memoryEvaluations = evaluations;
        if (isClient) {
          localStorage.setItem(STORAGE_KEYS.EVALUATIONS, JSON.stringify(evaluations));
        }
      }

      return { streets, warnings, evaluations };
    } catch (err) {
      console.warn('Supabase sync failed, using local cache:', err);
      return {
        streets: this.getStreets(),
        warnings: this.getWarnings(),
        evaluations: this.getEvaluations(),
      };
    }
  }

  static async addEvaluation(
    streetId: string,
    lighting: 'bright' | 'moderate' | 'dim',
    liveliness: 'busy' | 'moderate' | 'deserted',
    comment?: string,
    warningCategory?: WarningCategory
  ): Promise<{ success: boolean; message: string; updatedStreet?: Street }> {
    const rateLimitKey = `rate_${streetId}`;
    try {
      const rawLimits = isClient ? localStorage.getItem(STORAGE_KEYS.LAST_REPORTS) : null;
      const limits: Record<string, number> = rawLimits ? JSON.parse(rawLimits) : {};
      const lastTime = limits[rateLimitKey];
      const now = Date.now();

      if (lastTime && now - lastTime < 3 * 60 * 1000) {
        const remainingMinutes = Math.ceil((3 * 60 * 1000 - (now - lastTime)) / 60000);
        return {
          success: false,
          message: `Bu sokak için kısa süre önce bildirim yaptınız. Spam koruması nedeniyle ${remainingMinutes} dakika sonra tekrar deneyebilirsiniz.`,
        };
      }

      limits[rateLimitKey] = now;
      if (isClient) {
        localStorage.setItem(STORAGE_KEYS.LAST_REPORTS, JSON.stringify(limits));
      }
    } catch (e) {
      console.warn('Rate limit check error', e);
    }

    const streets = this.getStreets();
    const streetIndex = streets.findIndex((s) => s.id === streetId);
    if (streetIndex === -1) {
      return { success: false, message: 'Sokak bulunamadı' };
    }

    const targetStreet = { ...streets[streetIndex] };

    const lightingValue = lighting === 'bright' ? 95 : lighting === 'moderate' ? 60 : 30;
    const livelinessValue = liveliness === 'busy' ? 95 : liveliness === 'moderate' ? 60 : 25;

    const prevCount = targetStreet.ratingCount || 1;
    const newCount = prevCount + 1;
    targetStreet.lightingScore = Math.round(
      (targetStreet.lightingScore * prevCount + lightingValue) / newCount
    );
    targetStreet.livelinessScore = Math.round(
      (targetStreet.livelinessScore * prevCount + livelinessValue) / newCount
    );

    targetStreet.lightingStatus =
      targetStreet.lightingScore >= 75 ? 'bright' : targetStreet.lightingScore >= 50 ? 'moderate' : 'dim';
    targetStreet.livelinessStatus =
      targetStreet.livelinessScore >= 75 ? 'busy' : targetStreet.livelinessScore >= 45 ? 'moderate' : 'deserted';

    targetStreet.ratingCount = newCount;
    targetStreet.lastReportedAt = 'Az önce';
    targetStreet.isSufficientData = newCount >= 3;

    streets[streetIndex] = targetStreet;
    this.saveStreets(streets);

    try {
      await supabase.from('streets').upsert({
        id: targetStreet.id,
        name: targetStreet.name,
        neighborhood: targetStreet.neighborhood || 'Kadıköy',
        lighting_status: targetStreet.lightingStatus,
        lighting_score: targetStreet.lightingScore,
        liveliness_status: targetStreet.livelinessStatus,
        liveliness_score: targetStreet.livelinessScore,
        rating_count: targetStreet.ratingCount,
        is_sufficient_data: targetStreet.isSufficientData,
        coordinates: targetStreet.coordinates,
        is_active: true,
        updated_at: new Date().toISOString(),
      });

      await supabase.from('street_evaluations').insert({
        street_id: targetStreet.id,
        lighting,
        liveliness,
        warning_category: warningCategory || null,
        comment: comment ? comment.trim() : null,
        is_approved: true,
      });
    } catch (err) {
      console.error('Supabase evaluation sync error:', err);
    }

    const newEval: StreetEvaluation = {
      id: `eval-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      streetId: targetStreet.id,
      streetName: targetStreet.name,
      lighting,
      liveliness,
      warningCategory,
      comment: comment ? comment.trim() : undefined,
      createdAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now(),
      isSampleData: false,
    };

    const evaluations = [newEval, ...this.getEvaluations()];
    memoryEvaluations = evaluations;
    if (isClient) {
      try {
        localStorage.setItem(STORAGE_KEYS.EVALUATIONS, JSON.stringify(evaluations));
      } catch (e) {
        console.warn('Could not save evaluations', e);
      }
    }

    if (warningCategory && targetStreet.coordinates.length > 0) {
      await this.addWarning(
        warningCategory,
        targetStreet.name,
        targetStreet.coordinates[Math.floor(targetStreet.coordinates.length / 2)],
        comment
      );
    }

    return {
      success: true,
      message: 'Bildiriminiz veritabanına kaydedildi ve sokak skorları güncellendi.',
      updatedStreet: targetStreet,
    };
  }

  static getTripEvaluations(): TripEvaluation[] {
    if (!isClient) return memoryTripEvaluations;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TRIP_EVALUATIONS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not read trip evaluations', e);
    }
    return memoryTripEvaluations;
  }

  static hasEvaluatedTrip(tripId: string): boolean {
    if (!isClient) return !!memoryEvaluatedTrips[tripId];
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.EVALUATED_TRIPS);
      const evaluated: Record<string, boolean> = raw ? JSON.parse(raw) : {};
      return !!evaluated[tripId] || !!memoryEvaluatedTrips[tripId];
    } catch (e) {
      return !!memoryEvaluatedTrips[tripId];
    }
  }

  static async addTripEvaluation(
    evaluationData: Omit<TripEvaluation, 'id' | 'createdAt' | 'timestamp'>
  ): Promise<{ success: boolean; message: string; evaluation?: TripEvaluation }> {
    if (this.hasEvaluatedTrip(evaluationData.tripId)) {
      return {
        success: false,
        message: 'Bu yolculuk için değerlendirme zaten gönderilmiş.',
      };
    }

    try {
      await supabase.from('trip_evaluations').insert({
        trip_id: evaluationData.tripId,
        route_type: evaluationData.routeType,
        origin_name: evaluationData.originName,
        destination_name: evaluationData.destinationName,
        distance_meters: Math.round(evaluationData.distanceMeters),
        duration_minutes: Math.round(evaluationData.durationMinutes),
        lighting_rating: evaluationData.lightingRating,
        liveliness_rating: evaluationData.livelinessRating,
        met_expectations: evaluationData.metExpectations,
        issues: evaluationData.issues || [],
        comment: evaluationData.comment || null,
      });
    } catch (err) {
      console.error('Supabase trip_evaluations insert error:', err);
    }

    const newEval: TripEvaluation = {
      id: `teval-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      ...evaluationData,
      createdAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now(),
    };

    const list = [newEval, ...this.getTripEvaluations()];
    memoryTripEvaluations = list;
    memoryEvaluatedTrips[evaluationData.tripId] = true;

    if (isClient) {
      try {
        localStorage.setItem(STORAGE_KEYS.TRIP_EVALUATIONS, JSON.stringify(list));
        const raw = localStorage.getItem(STORAGE_KEYS.EVALUATED_TRIPS);
        const evaluated: Record<string, boolean> = raw ? JSON.parse(raw) : {};
        evaluated[evaluationData.tripId] = true;
        localStorage.setItem(STORAGE_KEYS.EVALUATED_TRIPS, JSON.stringify(evaluated));
      } catch (e) {
        console.warn('Could not save trip evaluation', e);
      }
    }

    return {
      success: true,
      message: 'Teşekkürler! Değerlendirmen Aydınlık Rota topluluğuna katkı sağlayacak.',
      evaluation: newEval,
    };
  }

  static getWarnings(): CommunityWarning[] {
    if (!isClient) return memoryWarnings;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WARNINGS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not read warnings', e);
    }
    return memoryWarnings;
  }

  static async addWarning(
    category: WarningCategory,
    streetName: string,
    coordinates: [number, number],
    description?: string
  ): Promise<{ success: boolean; message: string; warning?: CommunityWarning }> {
    const warnings = this.getWarnings();
    let insertedId = `warn-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

    try {
      const { data } = await supabase
        .from('community_warnings')
        .insert({
          category,
          street_name: streetName,
          latitude: coordinates[0],
          longitude: coordinates[1],
          description: description ? description.trim() : null,
          confirmations_count: 1,
          is_verified: false,
          is_active: true,
        })
        .select('id')
        .single();

      if (data?.id) insertedId = data.id;
    } catch (err) {
      console.error('Supabase community_warnings insert error:', err);
    }

    const newWarning: CommunityWarning = {
      id: insertedId,
      category,
      categoryLabel: WARNING_CATEGORY_LABELS[category] || 'Uyarı',
      streetName,
      coordinates,
      description: description ? description.trim() : undefined,
      createdAt: 'Az önce',
      timestamp: Date.now(),
      confirmationsCount: 1,
      isVerified: false,
      isSampleData: false,
    };

    const updated = [newWarning, ...warnings];
    memoryWarnings = updated;
    if (isClient) {
      try {
        localStorage.setItem(STORAGE_KEYS.WARNINGS, JSON.stringify(updated));
      } catch (e) {
        console.warn('Could not save warnings', e);
      }
    }

    return {
      success: true,
      message: 'Topluluk uyarısı haritaya eklendi.',
      warning: newWarning,
    };
  }

  static async confirmWarning(warningId: string): Promise<{ success: boolean; message: string }> {
    const warnings = this.getWarnings();
    const idx = warnings.findIndex((w) => w.id === warningId);
    if (idx === -1) return { success: false, message: 'Uyarı bulunamadı' };

    const target = { ...warnings[idx] };
    target.confirmationsCount += 1;
    if (target.confirmationsCount >= 3) {
      target.isVerified = true;
    }

    try {
      await supabase
        .from('community_warnings')
        .update({
          confirmations_count: target.confirmationsCount,
          is_verified: target.isVerified,
        })
        .eq('id', warningId);
    } catch (err) {
      console.error('Supabase warning confirm error:', err);
    }

    warnings[idx] = target;
    memoryWarnings = warnings;
    if (isClient) {
      try {
        localStorage.setItem(STORAGE_KEYS.WARNINGS, JSON.stringify(warnings));
      } catch (e) {
        console.warn('Could not update warning confirmation', e);
      }
    }

    return { success: true, message: 'Bu uyarıyı doğruladınız. Teşekkürler!' };
  }

  static getBusinesses(): Business[] {
    return NIGHT_BUSINESSES;
  }

  static getWeights(): AlgorithmWeights {
    if (!isClient) return DEFAULT_WEIGHTS;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WEIGHTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not read weights', e);
    }
    return DEFAULT_WEIGHTS;
  }

  static saveWeights(weights: AlgorithmWeights): void {
    if (!isClient) return;
    try {
      localStorage.setItem(STORAGE_KEYS.WEIGHTS, JSON.stringify(weights));
    } catch (e) {
      console.warn('Could not save weights', e);
    }
  }

  static hasSeenOnboarding(): boolean {
    if (!isClient) return true;
    try {
      return localStorage.getItem(STORAGE_KEYS.ONBOARDING_SEEN) === 'true';
    } catch (e) {
      return false;
    }
  }

  static setSeenOnboarding(seen: boolean): void {
    if (!isClient) return;
    try {
      localStorage.setItem(STORAGE_KEYS.ONBOARDING_SEEN, seen ? 'true' : 'false');
    } catch (e) {
      console.warn('Could not save onboarding status', e);
    }
  }

  static resetToDemo(): void {
    memoryStreets = INITIAL_STREETS;
    memoryEvaluations = INITIAL_EVALUATIONS;
    memoryWarnings = INITIAL_WARNINGS;
    memoryTripEvaluations = [];
    memoryEvaluatedTrips = {};

    if (!isClient) return;
    localStorage.removeItem(STORAGE_KEYS.STREETS);
    localStorage.removeItem(STORAGE_KEYS.EVALUATIONS);
    localStorage.removeItem(STORAGE_KEYS.TRIP_EVALUATIONS);
    localStorage.removeItem(STORAGE_KEYS.WARNINGS);
    localStorage.removeItem(STORAGE_KEYS.WEIGHTS);
    localStorage.removeItem(STORAGE_KEYS.LAST_REPORTS);
    localStorage.removeItem(STORAGE_KEYS.EVALUATED_TRIPS);
  }
}