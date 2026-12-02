export type LightingLevel = 'bright' | 'moderate' | 'dim';
export type LivelinessLevel = 'busy' | 'moderate' | 'deserted';

export type BusinessCategory =
  | 'cafe'
  | 'market'
  | 'bakery'
  | 'soup'
  | '24h'
  | 'dorm';

export type HelpPointCategory =
  | 'police'
  | 'hospital'
  | 'pharmacy'
  | 'gas_station'
  | 'cafe_24h'
  | 'dorm_security';

export type HelpPointStatus =
  | 'open_24h'
  | 'open_verified'
  | 'unverified_hours'
  | 'closed';

export interface HelpPoint {
  id: string;
  name: string;
  category: HelpPointCategory;
  categoryLabel: string;
  address: string;
  openStatus: HelpPointStatus;
  openStatusLabel: string;
  coordinates: [number, number]; // [lat, lng]
  phone?: string;
  description: string;
  distanceMeters?: number;
  walkingMinutes?: number;
}

export type WarningCategory =
  | 'broken_light'
  | 'dim_light'
  | 'roadwork'
  | 'closed_sidewalk'
  | 'deserted'
  | 'bright_positive';

export interface CommunityWarning {
  id: string;
  category: WarningCategory;
  categoryLabel: string;
  streetName: string;
  coordinates: [number, number];
  description?: string;
  createdAt: string;
  timestamp: number;
  confirmationsCount: number;
  isVerified: boolean;
  isSampleData: boolean;
}

export interface Street {
  id: string;
  name: string;
  neighborhood: string;
  lightingStatus: LightingLevel;
  lightingScore: number; // 0 - 100
  livelinessStatus: LivelinessLevel;
  livelinessScore: number; // 0 - 100
  ratingCount: number;
  lastReportedAt: string;
  isSufficientData: boolean;
  coordinates: [number, number][]; // [lat, lng][]
  isDemoData: boolean;
  tags?: string[];
}

export interface StreetEvaluation {
  id: string;
  streetId: string;
  streetName: string;
  lighting: LightingLevel;
  liveliness: LivelinessLevel;
  warningCategory?: WarningCategory;
  comment?: string;
  createdAt: string;
  timestamp?: number;
  isSampleData: boolean;
  userAnonymousToken?: string;
}

export interface Business {
  id: string;
  name: string;
  category: BusinessCategory;
  address: string;
  openHours: string;
  isVerifiedOpen: boolean;
  isSponsored: boolean;
  sponsorNote?: string;
  coordinates: [number, number]; // [lat, lng]
  phone?: string;
  description: string;
}

export interface RouteSegment {
  streetId: string;
  streetName: string;
  coordinates: [number, number][];
  lengthMeters: number;
  lightingStatus: LightingLevel;
  lightingScore: number;
  livelinessStatus: LivelinessLevel;
  livelinessScore: number;
}

export type RouteType = 'shortest' | 'bright' | 'lively';

export interface RouteOption {
  id: RouteType;
  title: string;
  subtitle: string;
  description: string;
  recommendationReason: string;
  distanceMeters: number;
  durationMinutes: number;
  coordinates: [number, number][];
  segments: RouteSegment[];
  lightingScore: number;
  livelinessScore: number;
  safetyPerceptionScore: number;
  diffMinutes: number;
  diffMeters: number;
  isAlternativeIdentical: boolean;
  routingProvider: 'osrm' | 'ors' | 'kadikoy-network' | 'valhalla';
  isDemoMode: boolean;
}

export interface AlgorithmWeights {
  lighting: number;   // default 0.40
  liveliness: number; // default 0.35
  distance: number;   // default 0.25
}

export interface PresetLocation {
  id: string;
  name: string;
  district: string;
  coordinates: [number, number];
  category: 'transport' | 'campus' | 'landmark' | 'park';
}

export interface WeatherInfo {
  region: string;
  temperature: number;
  weatherCode: number;
  description: string;
  precipitationProbability: number;
  windSpeed: number;
  contextAlert?: string;
  isLive: boolean;
  updatedAt: string;
}

export interface LiveWalkingState {
  isActive: boolean;
  originName: string;
  originCoord: [number, number];
  destinationName: string;
  targetCoord: [number, number];
  routeOption: RouteOption;
  remainingDistanceMeters: number;
  remainingDurationMinutes: number;
  currentStepText: string;
  isOffRoute: boolean;
  startTime: number;
  userLastCoord?: [number, number];
}

// ----------------------------------------------------
// FEATURE 1: YOLCULUĞUMU PAYLAŞ (SHARED JOURNEY) TYPES
// ----------------------------------------------------
export type JourneyStatus = 'active' | 'completed' | 'cancelled' | 'expired';

export interface SharedJourney {
  id: string;
  originName: string;
  originCoord: [number, number];
  destinationName: string;
  destinationCoord: [number, number];
  routeType: RouteType;
  routeTitle: string;
  distanceMeters: number;
  durationMinutes: number;
  estimatedArrival: string;
  startedAt: string;
  timestamp: number;
  expiresAt: number;
  status: JourneyStatus;
  coordinates: [number, number][];
  lightingScore: number;
  livelinessScore: number;
  isRevoked: boolean;
  isSampleData: boolean;
}

// ----------------------------------------------------
// FEATURE 2: YOLCULUK SONU DEĞERLENDİRMESİ TYPES
// ----------------------------------------------------
export type TripLightingRating =
  | 'very_good'
  | 'good'
  | 'moderate'
  | 'poor'
  | 'very_poor';

export type TripLivelinessRating =
  | 'very_busy'
  | 'busy'
  | 'moderate'
  | 'deserted'
  | 'very_deserted';

export type TripExpectationRating = 'yes' | 'partially' | 'no';

export type TripIssueType =
  | 'broken_light'
  | 'roadwork'
  | 'closed_sidewalk'
  | 'deserted'
  | 'no_issue';

export interface TripEvaluation {
  id: string;
  tripId: string;
  routeType: RouteType;
  originName: string;
  destinationName: string;
  distanceMeters: number;
  durationMinutes: number;
  lightingRating: TripLightingRating;
  livelinessRating: TripLivelinessRating;
  metExpectations: TripExpectationRating;
  issues: TripIssueType[];
  comment?: string;
  createdAt: string;
  timestamp: number;
}

export type ActiveTab = 'map' | 'report' | 'info';
