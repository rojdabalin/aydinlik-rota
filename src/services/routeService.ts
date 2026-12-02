import { AlgorithmWeights, RouteOption, RouteSegment, RouteType, Street } from '../types';
import { INITIAL_STREETS } from '../data/kadikoyData';

// Haversine formula to calculate distance between two [lat, lng] coordinates in meters
export function calculateDistanceMeters(coord1: [number, number], coord2: [number, number]): number {
  const R = 6371e3; // Earth radius in meters
  const lat1 = (coord1[0] * Math.PI) / 180;
  const lat2 = (coord2[0] * Math.PI) / 180;
  const deltaLat = ((coord2[0] - coord1[0]) * Math.PI) / 180;
  const deltaLng = ((coord2[1] - coord1[1]) * Math.PI) / 180;

  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLng / 2) * Math.sin(deltaLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

// Calculate total length of polyline coordinates
export function calculatePolylineLengthMeters(coords: [number, number][]): number {
  let total = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    total += calculateDistanceMeters(coords[i], coords[i + 1]);
  }
  return Math.round(total);
}

// Walking speed assumption: ~4.5 km/h = 75 meters per minute
export function calculateWalkingDurationMinutes(distanceMeters: number): number {
  return Math.max(1, Math.round(distanceMeters / 75));
}

// Default algorithm weights (configurable)
export const DEFAULT_WEIGHTS: AlgorithmWeights = {
  lighting: 0.40,
  liveliness: 0.35,
  distance: 0.25,
};

interface GraphEdge {
  fromNode: string;
  toNode: string;
  streetId: string;
  streetName: string;
  coords: [number, number][];
  distanceMeters: number;
}

const KADIKOY_NODES: Record<string, [number, number]> = {
  N_RIHTIM: [40.9912, 29.0225],
  N_MUVAKKITHANE_IN: [40.9904, 29.0232],
  N_MUVAKKITHANE_OUT: [40.9895, 29.0260],
  N_SOGUTLUCESME_MID: [40.9900, 29.0280],
  N_ALTIYOL_BOGA: [40.9898, 29.0305],
  N_HALITAGA_IN: [40.9918, 29.0260],
  N_HALITAGA_MID: [40.9912, 29.0285],
  N_HALITAGA_OUT: [40.9905, 29.0308],
  N_SERASKER_IN: [40.9898, 29.0260],
  N_SERASKER_OUT: [40.9875, 29.0285],
  N_BAHARIYE_TOP: [40.9898, 29.0305],
  N_BAHARIYE_MID: [40.9868, 29.0322],
  N_BAHARIYE_LOW: [40.9838, 29.0338],
  N_SAKIZ_GULU: [40.9870, 29.0302],
  N_DR_ESAT_ISIK: [40.9845, 29.0312],
  N_MODA_TOP: [40.9895, 29.0275],
  N_MODA_MID: [40.9835, 29.0278],
  N_MODA_LOW: [40.9798, 29.0260],
  N_MODA_SAHIL: [40.9785, 29.0245],
  N_RESIT_EFENDI_ALLEY: [40.9888, 29.0260],
  N_BADEMALTI_ALLEY: [40.9865, 29.0295],
  N_FERIT_TEK_ALLEY: [40.9820, 29.0295],
  N_SOGUTLUCESME_METRO: [40.9910, 29.0375],
  N_HAYDARPASA_KAMPUS: [40.9972, 29.0228],
};

const KADIKOY_EDGES: Omit<GraphEdge, 'distanceMeters'>[] = [
  // Bahariye Avenue (Bright & Lively)
  {
    fromNode: 'N_ALTIYOL_BOGA',
    toNode: 'N_BAHARIYE_MID',
    streetId: 'bahariye-cad',
    streetName: 'Bahariye Caddesi',
    coords: [
      [40.9898, 29.0305],
      [40.9882, 29.0315],
      [40.9868, 29.0322]
    ]
  },
  {
    fromNode: 'N_BAHARIYE_MID',
    toNode: 'N_BAHARIYE_LOW',
    streetId: 'bahariye-cad',
    streetName: 'Bahariye Caddesi',
    coords: [
      [40.9868, 29.0322],
      [40.9852, 29.0332],
      [40.9838, 29.0338]
    ]
  },
  // Söğütlüçeşme Avenue (Bright & Busy)
  {
    fromNode: 'N_MUVAKKITHANE_IN',
    toNode: 'N_MUVAKKITHANE_OUT',
    streetId: 'muvakkithane-cad',
    streetName: 'Muvakkıthane Caddesi',
    coords: [
      [40.9908, 29.0232],
      [40.9900, 29.0248],
      [40.9895, 29.0260]
    ]
  },
  {
    fromNode: 'N_RIHTIM',
    toNode: 'N_MUVAKKITHANE_IN',
    streetId: 'muvakkithane-cad',
    streetName: 'Rıhtım Meydan Yolu',
    coords: [
      [40.9912, 29.0225],
      [40.9904, 29.0232]
    ]
  },
  {
    fromNode: 'N_MUVAKKITHANE_OUT',
    toNode: 'N_SOGUTLUCESME_MID',
    streetId: 'sogutlucesme-cad',
    streetName: 'Söğütlüçeşme Caddesi',
    coords: [
      [40.9895, 29.0260],
      [40.9900, 29.0280]
    ]
  },
  {
    fromNode: 'N_SOGUTLUCESME_MID',
    toNode: 'N_ALTIYOL_BOGA',
    streetId: 'sogutlucesme-cad',
    streetName: 'Söğütlüçeşme Caddesi',
    coords: [
      [40.9900, 29.0280],
      [40.9898, 29.0305]
    ]
  },
  // Halitağa Avenue (Bright & Lively Student Hub)
  {
    fromNode: 'N_MUVAKKITHANE_OUT',
    toNode: 'N_HALITAGA_IN',
    streetId: 'halitaga-cad',
    streetName: 'Halitağa Bağlantısı',
    coords: [
      [40.9895, 29.0260],
      [40.9918, 29.0260]
    ]
  },
  {
    fromNode: 'N_HALITAGA_IN',
    toNode: 'N_HALITAGA_MID',
    streetId: 'halitaga-cad',
    streetName: 'Halitağa Caddesi',
    coords: [
      [40.9918, 29.0260],
      [40.9912, 29.0285]
    ]
  },
  {
    fromNode: 'N_HALITAGA_MID',
    toNode: 'N_HALITAGA_OUT',
    streetId: 'halitaga-cad',
    streetName: 'Halitağa Caddesi',
    coords: [
      [40.9912, 29.0285],
      [40.9905, 29.0308]
    ]
  },
  {
    fromNode: 'N_HALITAGA_OUT',
    toNode: 'N_ALTIYOL_BOGA',
    streetId: 'halitaga-cad',
    streetName: 'Altıyol Girişi',
    coords: [
      [40.9905, 29.0308],
      [40.9898, 29.0305]
    ]
  },
  // Serasker Cad
  {
    fromNode: 'N_MUVAKKITHANE_OUT',
    toNode: 'N_SERASKER_IN',
    streetId: 'serasker-cad',
    streetName: 'Serasker Caddesi',
    coords: [
      [40.9895, 29.0260],
      [40.9898, 29.0260]
    ]
  },
  {
    fromNode: 'N_SERASKER_IN',
    toNode: 'N_SERASKER_OUT',
    streetId: 'serasker-cad',
    streetName: 'Serasker Caddesi',
    coords: [
      [40.9898, 29.0260],
      [40.9885, 29.0270],
      [40.9875, 29.0285]
    ]
  },
  // Sakız Gülü Sokak (Lively cafe street connecting Serasker & Bahariye)
  {
    fromNode: 'N_SERASKER_OUT',
    toNode: 'N_BAHARIYE_MID',
    streetId: 'sakiz-gulu-sok',
    streetName: 'Sakız Gülü Sokak',
    coords: [
      [40.9875, 29.0285],
      [40.9870, 29.0302],
      [40.9868, 29.0322]
    ]
  },
  // Moda Caddesi North
  {
    fromNode: 'N_SERASKER_OUT',
    toNode: 'N_MODA_TOP',
    streetId: 'moda-cad-1',
    streetName: 'Moda Caddesi',
    coords: [
      [40.9875, 29.0285],
      [40.9875, 29.0278],
      [40.9895, 29.0275]
    ]
  },
  {
    fromNode: 'N_SERASKER_OUT',
    toNode: 'N_MODA_MID',
    streetId: 'moda-cad-1',
    streetName: 'Moda Caddesi',
    coords: [
      [40.9875, 29.0285],
      [40.9855, 29.0282],
      [40.9835, 29.0278]
    ]
  },
  // Dr. Esat Işık Cad
  {
    fromNode: 'N_BAHARIYE_MID',
    toNode: 'N_MODA_MID',
    streetId: 'dr-esat-isik-cad',
    streetName: 'Dr. Esat Işık Caddesi',
    coords: [
      [40.9868, 29.0322],
      [40.9845, 29.0312],
      [40.9835, 29.0278]
    ]
  },
  // Moda Caddesi South to Sahil Park
  {
    fromNode: 'N_MODA_MID',
    toNode: 'N_MODA_LOW',
    streetId: 'moda-cad-2',
    streetName: 'Moda Caddesi',
    coords: [
      [40.9835, 29.0278],
      [40.9815, 29.0272],
      [40.9798, 29.0260]
    ]
  },
  {
    fromNode: 'N_MODA_LOW',
    toNode: 'N_MODA_SAHIL',
    streetId: 'moda-cad-2',
    streetName: 'Moda Sahil Park Yolu',
    coords: [
      [40.9798, 29.0260],
      [40.9785, 29.0245]
    ]
  },
  // Shortcuts & Quiet alleys
  {
    fromNode: 'N_MUVAKKITHANE_OUT',
    toNode: 'N_SERASKER_OUT',
    streetId: 'resit-efendi-sok',
    streetName: 'Reşit Efendi Çıkmazı (Karanlık Ara Sokak)',
    coords: [
      [40.9895, 29.0260],
      [40.9888, 29.0260],
      [40.9875, 29.0285]
    ]
  },
  {
    fromNode: 'N_ALTIYOL_BOGA',
    toNode: 'N_MODA_MID',
    streetId: 'bademalti-sok',
    streetName: 'Bademaltı & Karakol Yan Sokağı (Sessiz Ara Yol)',
    coords: [
      [40.9898, 29.0305],
      [40.9882, 29.0315],
      [40.9865, 29.0295],
      [40.9835, 29.0278]
    ]
  },
  {
    fromNode: 'N_MODA_MID',
    toNode: 'N_MODA_SAHIL',
    streetId: 'ferit-tek-sok',
    streetName: 'Ferit Tek Sokak (Kıyı Kestirmesi - Issız)',
    coords: [
      [40.9835, 29.0278],
      [40.9820, 29.0295],
      [40.9805, 29.0285],
      [40.9785, 29.0245]
    ]
  },
  {
    fromNode: 'N_ALTIYOL_BOGA',
    toNode: 'N_SOGUTLUCESME_METRO',
    streetId: 'sogutlucesme-cad',
    streetName: 'Söğütlüçeşme Aksı',
    coords: [
      [40.9898, 29.0305],
      [40.9904, 29.0340],
      [40.9910, 29.0375]
    ]
  },
  {
    fromNode: 'N_RIHTIM',
    toNode: 'N_HAYDARPASA_KAMPUS',
    streetId: 'muvakkithane-cad',
    streetName: 'Rıhtım Boyu Yaya Yolu',
    coords: [
      [40.9912, 29.0225],
      [40.9940, 29.0226],
      [40.9972, 29.0228]
    ]
  }
];

function findClosestNode(target: [number, number]): string {
  let closestNode = 'N_ALTIYOL_BOGA';
  let minDistance = Infinity;

  for (const [nodeId, coord] of Object.entries(KADIKOY_NODES)) {
    const dist = calculateDistanceMeters(target, coord);
    if (dist < minDistance) {
      minDistance = dist;
      closestNode = nodeId;
    }
  }

  return closestNode;
}

function buildGraph() {
  const adjacency: Record<string, GraphEdge[]> = {};

  for (const nodeId of Object.keys(KADIKOY_NODES)) {
    adjacency[nodeId] = [];
  }

  for (const edge of KADIKOY_EDGES) {
    const distanceMeters = calculatePolylineLengthMeters(edge.coords);

    adjacency[edge.fromNode]?.push({
      ...edge,
      distanceMeters,
    });

    adjacency[edge.toNode]?.push({
      fromNode: edge.toNode,
      toNode: edge.fromNode,
      streetId: edge.streetId,
      streetName: edge.streetName,
      coords: [...edge.coords].reverse(),
      distanceMeters,
    });
  }

  return adjacency;
}

interface PathResult {
  nodes: string[];
  edges: GraphEdge[];
  totalDistanceMeters: number;
}

function findDijkstraPath(
  startNode: string,
  endNode: string,
  mode: RouteType,
  weights: AlgorithmWeights,
  streetsMap: Map<string, Street>
): PathResult | null {
  const adjacency = buildGraph();

  const distances: Record<string, number> = {};
  const previousEdge: Record<string, GraphEdge | null> = {};
  const previousNode: Record<string, string | null> = {};
  const unvisited = new Set<string>();

  for (const nodeId of Object.keys(KADIKOY_NODES)) {
    distances[nodeId] = Infinity;
    previousEdge[nodeId] = null;
    previousNode[nodeId] = null;
    unvisited.add(nodeId);
  }

  distances[startNode] = 0;

  while (unvisited.size > 0) {
    let currentNode: string | null = null;
    let minDistance = Infinity;

    for (const node of unvisited) {
      if (distances[node] < minDistance) {
        minDistance = distances[node];
        currentNode = node;
      }
    }

    if (!currentNode || minDistance === Infinity) break;
    if (currentNode === endNode) break;

    unvisited.delete(currentNode);

    const neighbors = adjacency[currentNode] || [];
    for (const edge of neighbors) {
      if (!unvisited.has(edge.toNode)) continue;

      let edgeCost = edge.distanceMeters;

      const street = streetsMap.get(edge.streetId);
      const lightingScore = street ? street.lightingScore : 50;
      const livelinessScore = street ? street.livelinessScore : 50;

      if (mode === 'bright') {
        // Prioritize lighting: high lighting decreases cost significantly
        const factor = (lightingScore * 0.7) + (livelinessScore * 0.3);
        const penaltyMultiplier = Math.max(0.55, 2.7 - (factor / 100) * 2.1);
        edgeCost = edge.distanceMeters * penaltyMultiplier;
      } else if (mode === 'lively') {
        // Prioritize liveliness: cafes, pedestrian movement, open venues
        const factor = (livelinessScore * 0.75) + (lightingScore * 0.25);
        const penaltyMultiplier = Math.max(0.55, 2.7 - (factor / 100) * 2.1);
        edgeCost = edge.distanceMeters * penaltyMultiplier;
      }
      // Mode 'shortest' leaves edgeCost = distanceMeters strictly

      const newDistance = distances[currentNode] + edgeCost;
      if (newDistance < distances[edge.toNode]) {
        distances[edge.toNode] = newDistance;
        previousEdge[edge.toNode] = edge;
        previousNode[edge.toNode] = currentNode;
      }
    }
  }

  if (distances[endNode] === Infinity) return null;

  const pathNodes: string[] = [];
  const pathEdges: GraphEdge[] = [];
  let curr: string | null = endNode;

  while (curr) {
    pathNodes.unshift(curr);
    const edge = previousEdge[curr];
    if (edge) {
      pathEdges.unshift(edge);
      curr = previousNode[curr];
    } else {
      break;
    }
  }

  let totalMeters = 0;
  for (const edge of pathEdges) {
    totalMeters += edge.distanceMeters;
  }

  return {
    nodes: pathNodes,
    edges: pathEdges,
    totalDistanceMeters: totalMeters,
  };
}

// Convert graph edges to full RouteOption
function buildRouteOption(
  id: RouteType,
  pathResult: PathResult,
  originCoord: [number, number],
  destCoord: [number, number],
  streetsMap: Map<string, Street>,
  weights: AlgorithmWeights,
  provider: 'osrm' | 'ors' | 'kadikoy-network' = 'kadikoy-network'
): RouteOption {
  const allCoordinates: [number, number][] = [];
  allCoordinates.push(originCoord);

  const segments: RouteSegment[] = [];
  let weightedLightingSum = 0;
  let weightedLivelinessSum = 0;
  let totalLength = 0;

  for (const edge of pathResult.edges) {
    for (const pt of edge.coords) {
      allCoordinates.push(pt);
    }

    const street = streetsMap.get(edge.streetId);
    const lightingScore = street ? street.lightingScore : 55;
    const livelinessScore = street ? street.livelinessScore : 50;
    const lightingStatus = street ? street.lightingStatus : 'moderate';
    const livelinessStatus = street ? street.livelinessStatus : 'moderate';

    segments.push({
      streetId: edge.streetId,
      streetName: edge.streetName,
      coordinates: edge.coords,
      lengthMeters: edge.distanceMeters,
      lightingStatus,
      lightingScore,
      livelinessStatus,
      livelinessScore,
    });

    weightedLightingSum += lightingScore * edge.distanceMeters;
    weightedLivelinessSum += livelinessScore * edge.distanceMeters;
    totalLength += edge.distanceMeters;
  }

  allCoordinates.push(destCoord);

  const avgLightingScore = totalLength > 0 ? Math.round(weightedLightingSum / totalLength) : 60;
  const avgLivelinessScore = totalLength > 0 ? Math.round(weightedLivelinessSum / totalLength) : 55;
  const durationMinutes = calculateWalkingDurationMinutes(totalLength);

  const compositeScore = Math.round(
    (avgLightingScore * weights.lighting) +
    (avgLivelinessScore * weights.liveliness) +
    ((100 - Math.min(100, (durationMinutes / 30) * 100)) * weights.distance)
  );

  let title = 'En Kısa Rota';
  let subtitle = 'Doğrudan Mesafe';
  let description = 'Sokak aydınlatması veya kalabalık durumuna bakmaksızın en kısa yürüyüş mesafesini sunar.';
  let recommendationReason = 'En hızlı varış odaklı, doğrudan yaya mesafesi.';

  if (id === 'bright') {
    title = 'Daha Aydınlık Rota';
    subtitle = 'Yüksek Aydınlatma Odaklı';
    description = 'Topluluk değerlendirmelerine göre lambaları çalışan, yüksek aydınlatmalı ana caddeleri tercih eder.';
    recommendationReason = 'Topluluk bildirimlerine göre aydınlatması en yüksek sokakları seçer.';
  } else if (id === 'lively') {
    title = 'Daha İşlek Rota';
    subtitle = 'Canlı ve Açık Mekanlar';
    description = 'Gece açık dükkanların, kafelerin ve yaya sirkülasyonunun yoğun olduğu caddeleri takip eder.';
    recommendationReason = 'Açık mekanlar ve sürekli insan hareketi bulunan caddeleri önceliklendirir.';
  }

  return {
    id,
    title,
    subtitle,
    description,
    recommendationReason,
    distanceMeters: totalLength,
    durationMinutes,
    coordinates: allCoordinates,
    segments,
    lightingScore: avgLightingScore,
    livelinessScore: avgLivelinessScore,
    safetyPerceptionScore: compositeScore,
    diffMinutes: 0,
    diffMeters: 0,
    isAlternativeIdentical: false,
    routingProvider: provider,
    isDemoMode: provider === 'kadikoy-network',
  };
}

// Fetch real pedestrian walking route from OSRM public service
export async function fetchOSRMRoute(
  origin: [number, number],
  destination: [number, number]
): Promise<{ coordinates: [number, number][]; distanceMeters: number; durationMinutes: number } | null> {
  try {
    const url = `https://router.project-osrm.org/route/v1/walking/${origin[1]},${origin[0]};${destination[1]},${destination[0]}?overview=full&geometries=geojson`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!res.ok) return null;
    const data = await res.json();

    if (data.code === 'Ok' && data.routes && data.routes.length > 0) {
      const route = data.routes[0];
      const rawCoords: [number, number][] = route.geometry.coordinates; // [lng, lat]
      const coordinates: [number, number][] = rawCoords.map((c) => [c[1], c[0]]); // [lat, lng]
      const distanceMeters = Math.round(route.distance);
      const durationMinutes = Math.max(1, Math.round(route.duration / 60));

      return { coordinates, distanceMeters, durationMinutes };
    }
  } catch (err) {
    // Graceful fallback to built-in Kadıköy graph
  }
  return null;
}

// Main 3-Route Generator: En Kısa, Daha Aydınlık, Daha İşlek
export async function calculateKadikoyDemoRoutes(
  origin: [number, number],
  destination: [number, number],
  streets: Street[] = INITIAL_STREETS,
  weights: AlgorithmWeights = DEFAULT_WEIGHTS
): Promise<{
  shortest: RouteOption;
  bright: RouteOption;
  lively: RouteOption;
}> {

  const inKadikoyDemo = ([lat, lng]: [number, number]) =>
    lat >= 40.970 && lat <= 41.020 &&
    lng >= 29.000 && lng <= 29.085;

  if (!inKadikoyDemo(origin) || !inKadikoyDemo(destination)) {
    throw new Error(
      'Bu güzergâh Kadıköy demo alanının dışında. Gerçek yaya rotası henüz kullanılamıyor.'
    );
  }

  const streetsMap = new Map<string, Street>();
  for (const s of streets) {
    streetsMap.set(s.id, s);
  }

  const startNode = findClosestNode(origin);
  const endNode = findClosestNode(destination);

  let shortestPath = findDijkstraPath(startNode, endNode, 'shortest', weights, streetsMap);
  let brightPath = findDijkstraPath(startNode, endNode, 'bright', weights, streetsMap);
  let livelyPath = findDijkstraPath(startNode, endNode, 'lively', weights, streetsMap);

  // Fallback if disconnected
  if (!shortestPath) {
    shortestPath = {
      nodes: [startNode, endNode],
      edges: [
        {
          fromNode: startNode,
          toNode: endNode,
          streetId: 'bahariye-cad',
          streetName: 'Bahariye Caddesi Bağlantısı',
          coords: [origin, destination],
          distanceMeters: calculateDistanceMeters(origin, destination),
        }
      ],
      totalDistanceMeters: calculateDistanceMeters(origin, destination),
    };
  }

  if (!brightPath) brightPath = shortestPath;
  if (!livelyPath) livelyPath = brightPath;

  const provider: 'kadikoy-network' = 'kadikoy-network';

  const shortestOption = buildRouteOption('shortest', shortestPath, origin, destination, streetsMap, weights, provider);
  const brightOption = buildRouteOption('bright', brightPath, origin, destination, streetsMap, weights, provider);
  const livelyOption = buildRouteOption('lively', livelyPath, origin, destination, streetsMap, weights, provider);

  // Calculate difference relative to shortest
  brightOption.diffMinutes = Math.max(0, brightOption.durationMinutes - shortestOption.durationMinutes);
  brightOption.diffMeters = Math.max(0, brightOption.distanceMeters - shortestOption.distanceMeters);

  livelyOption.diffMinutes = Math.max(0, livelyOption.durationMinutes - shortestOption.durationMinutes);
  livelyOption.diffMeters = Math.max(0, livelyOption.distanceMeters - shortestOption.distanceMeters);

  // Check if paths are identical
  const shortestCoordsStr = JSON.stringify(shortestOption.coordinates);
  const brightCoordsStr = JSON.stringify(brightOption.coordinates);
  const livelyCoordsStr = JSON.stringify(livelyOption.coordinates);

  brightOption.isAlternativeIdentical = shortestCoordsStr === brightCoordsStr;
  livelyOption.isAlternativeIdentical =
    shortestCoordsStr === livelyCoordsStr || brightCoordsStr === livelyCoordsStr;

  return {
    shortest: shortestOption,
    bright: brightOption,
    lively: livelyOption,
  };
}

// Backward-compatible adapter for existing calls
export async function calculateAlternativeRoutes(
  origin: [number, number],
  destination: [number, number],
  streets: Street[] = INITIAL_STREETS,
  weights: AlgorithmWeights = DEFAULT_WEIGHTS
): Promise<{ shortest: RouteOption; bright: RouteOption | null; lively: RouteOption | null }> {
  return calculateThreeAlternativeRoutes(origin, destination, streets, weights);
}


/** City-wide routes: always use a real pedestrian routing service, never the Kadıköy demo graph. */
export async function calculateThreeAlternativeRoutes(
  origin: [number, number],
  destination: [number, number],
  _streets: Street[] = INITIAL_STREETS,
  _weights: AlgorithmWeights = DEFAULT_WEIGHTS
): Promise<{ shortest: RouteOption; bright: RouteOption | null; lively: RouteOption | null }> {
  const response = await fetch('/api/route', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ origin, destination }),
  });
  const data = await response.json();
  if (!response.ok || !Array.isArray(data.routes) || !data.routes.length) {
    throw new Error(typeof data.error === 'string' ? data.error : 'Gerçek yaya rotası hesaplanamadı.');
  }

  // All returned options are *actual, distinct pedestrian paths*, not inferred safety rankings.
  const options = data.routes.slice(0, 3).map((route: any, idx: number): RouteOption => {
    const id: RouteType = idx === 0 ? 'shortest' : idx === 1 ? 'bright' : 'lively';
    const title = idx === 0 ? 'Yaya Güzergâhı' : `Alternatif Yaya Güzergâhı ${idx}`;
    return {
      id, title,
      subtitle: 'OpenStreetMap yaya yolu',
      description: 'Gerçek yaya yolu ağı üzerinden hesaplanmıştır. Aydınlık ve kalabalıklık seviyesi henüz doğrulanmamıştır.',
      recommendationReason: 'Yaya yollarını izleyen tahmini güzergâh; güvenlik garantisi vermez.',
      distanceMeters: route.distanceMeters,
      durationMinutes: route.durationMinutes,
      coordinates: route.coordinates,
      segments: (Array.isArray(route.segments) ? route.segments : []).map((s: any, j: number) => ({
        streetId: `osm-${j}`, streetName: s.name || 'Yaya yolu',
        coordinates: [], lengthMeters: s.distanceMeters,
        lightingStatus: 'moderate' as const, lightingScore: -1,
        livelinessStatus: 'moderate' as const, livelinessScore: -1,
      })),
      lightingScore: -1,
      livelinessScore: -1,
      safetyPerceptionScore: -1,
      diffMinutes: Math.max(0, route.durationMinutes - data.routes[0].durationMinutes),
      diffMeters: Math.max(0, route.distanceMeters - data.routes[0].distanceMeters),
      isAlternativeIdentical: false,
      routingProvider: 'valhalla',
      isDemoMode: false,
    };
  });
  return { shortest: options[0], bright: options[1] ?? null, lively: options[2] ?? null };
}
