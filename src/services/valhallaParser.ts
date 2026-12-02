// Pure parser for Valhalla OSRM-compatible GeoJSON pedestrian routes.
const ISTANBUL_BOUNDS = { south: 40.70, north: 41.65, west: 28.10, east: 30.20 };
type Coordinate = [number, number];
export function isIstanbulCoordinate(value: unknown): value is Coordinate {
  return Array.isArray(value) && value.length === 2 &&
    value.every((v) => typeof v === 'number' && Number.isFinite(v)) &&
    value[0] >= ISTANBUL_BOUNDS.south && value[0] <= ISTANBUL_BOUNDS.north &&
    value[1] >= ISTANBUL_BOUNDS.west && value[1] <= ISTANBUL_BOUNDS.east;
}

export interface PedestrianRoute {
  coordinates: Coordinate[];
  distanceMeters: number;
  durationMinutes: number;
  segments: { name: string; distanceMeters: number }[];
}

// Valhalla OSRM-compatible response: meters, seconds, GeoJSON coordinates [lng, lat].
export function parseValhallaRoutes(json: unknown, origin: Coordinate, destination: Coordinate): PedestrianRoute[] {
  if (!json || typeof json !== 'object') return [];
  const list = (json as { routes?: unknown }).routes;
  if (!Array.isArray(list)) return [];
  const result: PedestrianRoute[] = [];
  const seen = new Set<string>();
  for (const item of list.slice(0, 3)) {
    if (!item || typeof item !== 'object') continue;
    const route = item as Record<string, any>;
    const coords = route.geometry?.coordinates;
    if (!Array.isArray(coords) || coords.length < 2) continue;
    const points: Coordinate[] = [];
    let valid = true;
    for (const c of coords) {
      if (!Array.isArray(c) || c.length < 2 || !Number.isFinite(c[0]) || !Number.isFinite(c[1])) { valid = false; break; }
      points.push([c[1], c[0]]);
    }
    if (!valid || !points.every((c) => c[0] >= 39 && c[0] <= 43 && c[1] >= 26 && c[1] <= 32)) continue;
    const meters = Number(route.distance);
    const seconds = Number(route.duration);
    if (!Number.isFinite(meters) || !Number.isFinite(seconds) || meters <= 0 || seconds <= 0) continue;
    // Filter badly formed or disconnected responses; never synthesize straight geometry.
    const endpointsNear = (a: Coordinate, b: Coordinate) =>
      Math.hypot((a[0] - b[0]) * 111000, (a[1] - b[1]) * 84000) < 1200;
    if (!endpointsNear(points[0], origin) || !endpointsNear(points[points.length - 1], destination)) continue;
    const fingerprint = JSON.stringify(points.filter((_, i) => i % Math.max(1, Math.floor(points.length / 20)) === 0));
    if (seen.has(fingerprint)) continue;
    seen.add(fingerprint);
    const steps = Array.isArray(route.legs) ? route.legs.flatMap((leg: any) => Array.isArray(leg.steps) ? leg.steps : []) : [];
    const segments = steps.filter((step: any) => Number(step?.distance) > 0).map((step: any) => ({
      name: typeof step.name === 'string' && step.name ? step.name : 'İsimsiz yaya yolu',
      distanceMeters: Math.round(step.distance),
    }));
    result.push({ coordinates: points, distanceMeters: Math.round(meters), durationMinutes: Math.max(1, Math.round(seconds / 60)), segments });
  }
  return result.sort((a, b) => a.distanceMeters - b.distanceMeters);
}
