import React, { useEffect, useRef } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Business,
  CommunityWarning,
  HelpPoint,
  LiveWalkingState,
  RouteOption,
  Street,
} from '../types';

interface MapInnerProps {
  center: [number, number];
  zoom: number;
  origin: [number, number] | null;
  destination: [number, number] | null;
  userLocation: [number, number] | null;
  selectedRoute: RouteOption | null;
  alternativeRoutes: RouteOption[];
  streets: Street[];
  businesses: Business[];
  helpPoints: HelpPoint[];
  communityWarnings: CommunityWarning[];
  showStreetLayer: boolean;
  showBusinessLayer: boolean;
  showHelpPointsLayer: boolean;
  showWarningsLayer: boolean;
  walkingState?: LiveWalkingState;
  onSelectStreet: (street: Street) => void;
  onSelectBusiness: (business: Business) => void;
  onSelectHelpPoint: (point: HelpPoint) => void;
  onSelectWarning: (warning: CommunityWarning) => void;
  onMapClick?: (latlng: [number, number]) => void;
  onSelectRouteType?: (type: 'shortest' | 'bright' | 'lively') => void;
}

const createCustomMarker = (html: string, size = 36) => {
  return L.divIcon({
    html,
    className: 'custom-leaflet-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
};

const userIcon = L.divIcon({
  html: `
    <div class="relative flex items-center justify-center w-8 h-8">
      <span class="absolute w-8 h-8 rounded-full bg-cyan-400 opacity-40 animate-ping"></span>
      <span class="relative w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-[0_0_12px_rgba(6,182,212,0.9)]"></span>
    </div>
  `,
  className: 'custom-leaflet-user',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const originIcon = createCustomMarker(`
  <div class="relative flex flex-col items-center">
    <div class="w-8 h-8 rounded-full bg-cyan-500 border-2 border-white shadow-[0_0_15px_rgba(6,182,212,0.8)] flex items-center justify-center text-white font-extrabold text-xs">
      A
    </div>
    <div class="w-1.5 h-2 bg-cyan-500 -mt-0.5"></div>
  </div>
`);

const destinationIcon = createCustomMarker(`
  <div class="relative flex flex-col items-center">
    <div class="w-8 h-8 rounded-full bg-emerald-500 border-2 border-white shadow-[0_0_15px_rgba(16,185,129,0.8)] flex items-center justify-center text-white font-extrabold text-xs">
      B
    </div>
    <div class="w-1.5 h-2 bg-emerald-500 -mt-0.5"></div>
  </div>
`);

// Icons for Community Warnings
const getWarningIcon = (cat: string) => {
  let emoji = '⚠️';
  let bgColor = 'bg-amber-600';

  if (cat === 'broken_light') {
    emoji = '💡';
    bgColor = 'bg-rose-600';
  } else if (cat === 'roadwork') {
    emoji = '🚧';
    bgColor = 'bg-orange-600';
  } else if (cat === 'closed_sidewalk') {
    emoji = '🚷';
    bgColor = 'bg-red-700';
  } else if (cat === 'deserted') {
    emoji = '🍃';
    bgColor = 'bg-slate-700';
  } else if (cat === 'bright_positive') {
    emoji = '✨';
    bgColor = 'bg-emerald-600';
  }

  return L.divIcon({
    html: `
      <div class="w-7 h-7 rounded-full ${bgColor} ring-2 ring-white/60 text-white shadow-lg flex items-center justify-center text-xs transition-transform hover:scale-125">
        ${emoji}
      </div>
    `,
    className: 'custom-warning-marker',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
};

// Icons for Help Points
const getHelpPointIcon = (cat: string) => {
  let emoji = '🚨';
  let bgColor = 'bg-blue-600';

  if (cat === 'police') {
    emoji = '👮';
    bgColor = 'bg-blue-600';
  } else if (cat === 'hospital') {
    emoji = '🏥';
    bgColor = 'bg-rose-600';
  } else if (cat === 'pharmacy') {
    emoji = '💊';
    bgColor = 'bg-emerald-600';
  } else if (cat === 'gas_station') {
    emoji = '⛽';
    bgColor = 'bg-amber-600';
  } else if (cat === 'dorm_security') {
    emoji = '🏢';
    bgColor = 'bg-indigo-600';
  }

  return L.divIcon({
    html: `
      <div class="w-8 h-8 rounded-full ${bgColor} ring-2 ring-white shadow-[0_0_12px_rgba(255,255,255,0.4)] flex items-center justify-center text-sm transition-transform hover:scale-125">
        ${emoji}
      </div>
    `,
    className: 'custom-helppoint-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

const getBusinessIcon = (category: string, isSponsored: boolean) => {
  let emoji = '🏪';
  let bgColor = 'bg-slate-700';
  let ringColor = isSponsored ? 'ring-2 ring-amber-400' : 'ring-1 ring-white/30';

  if (category === 'cafe') {
    emoji = '☕';
    bgColor = 'bg-amber-600';
  } else if (category === 'market') {
    emoji = '🛒';
    bgColor = 'bg-emerald-600';
  } else if (category === 'bakery' || category === 'soup') {
    emoji = '🍲';
    bgColor = 'bg-orange-600';
  } else if (category === 'dorm') {
    emoji = '🏢';
    bgColor = 'bg-indigo-600';
  } else if (category === '24h') {
    emoji = '🌙';
    bgColor = 'bg-cyan-600';
  }

  return L.divIcon({
    html: `
      <div class="relative group cursor-pointer">
        <div class="w-7 h-7 rounded-full ${bgColor} ${ringColor} text-white shadow-md flex items-center justify-center text-xs transition-transform hover:scale-125">
          ${emoji}
        </div>
        ${isSponsored ? '<span class="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border border-navy-900"></span>' : ''}
      </div>
    `,
    className: 'custom-business-marker',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
};

// Map click & pan controller helper
function MapEventsController({
  onMapClick,
  center,
  zoom,
}: {
  onMapClick?: (latlng: [number, number]) => void;
  center: [number, number];
  zoom: number;
}) {
  const map = useMap();

  useMapEvents({
    click(e) {
      if (onMapClick) {
        onMapClick([e.latlng.lat, e.latlng.lng]);
      }
    },
  });

  const prevCenterRef = useRef(center);
  useEffect(() => {
    if (
      prevCenterRef.current[0] !== center[0] ||
      prevCenterRef.current[1] !== center[1]
    ) {
      map.flyTo(center, zoom, { duration: 1.2 });
      prevCenterRef.current = center;
    }
  }, [center, zoom, map]);

  return null;
}

// Auto-fit bounds when routes change
function RouteBoundsFitter({ routeCoords }: { routeCoords: [number, number][] | null }) {
  const map = useMap();

  useEffect(() => {
    if (routeCoords && routeCoords.length > 1) {
      try {
        const bounds = L.latLngBounds(routeCoords.map((c) => [c[0], c[1]]));
        map.fitBounds(bounds, {
          padding: [50, 50],
          maxZoom: 16,
          duration: 1.0,
        });
      } catch (e) {
        // bounds error fallback
      }
    }
  }, [routeCoords, map]);

  return null;
}

export const MapInner: React.FC<MapInnerProps> = ({
  center,
  zoom,
  origin,
  destination,
  userLocation,
  selectedRoute,
  alternativeRoutes,
  streets,
  businesses,
  helpPoints,
  communityWarnings,
  showStreetLayer,
  showBusinessLayer,
  showHelpPointsLayer,
  showWarningsLayer,
  walkingState,
  onSelectStreet,
  onSelectBusiness,
  onSelectHelpPoint,
  onSelectWarning,
  onMapClick,
  onSelectRouteType,
}) => {
  return (
    <div className="w-full h-full relative">
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={false}
        className="w-full h-full z-0 bg-navy-950"
      >
        {/* Standard OpenStreetMap TileLayer with dark mode CSS filter - ZERO API KEY REQUIRED */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="osm-dark-tiles"
          maxZoom={19}
        />

        <MapEventsController onMapClick={onMapClick} center={center} zoom={zoom} />

        {selectedRoute && (
          <RouteBoundsFitter routeCoords={selectedRoute.coordinates} />
        )}

        {/* 1. STREET EVALUATION LAYER */}
        {showStreetLayer &&
          streets.map((street) => {
            let color = '#10B981';
            let dashArray = undefined;

            if (!street.isSufficientData) {
              color = '#64748B';
              dashArray = '5, 8';
            } else if (street.lightingStatus === 'bright') {
              color = '#06B6D4';
            } else if (street.lightingStatus === 'moderate') {
              color = '#F59E0B';
            } else {
              color = '#EF4444';
            }

            return (
              <Polyline
                key={street.id}
                positions={street.coordinates}
                pathOptions={{
                  color,
                  weight: 5,
                  opacity: 0.75,
                  dashArray,
                  lineCap: 'round',
                  lineJoin: 'round',
                }}
                eventHandlers={{
                  click: () => onSelectStreet(street),
                }}
              />
            );
          })}

        {/* 2. ALTERNATIVE ROUTES (Inactive lines) */}
        {alternativeRoutes.map((alt) => {
          if (!alt || alt.coordinates.length <= 1) return null;
          return (
            <Polyline
              key={`alt-${alt.id}`}
              positions={alt.coordinates}
              pathOptions={{
                color: alt.id === 'lively' ? '#A855F7' : '#64748B',
                weight: 5,
                opacity: 0.65,
                dashArray: '8, 8',
                lineCap: 'round',
              }}
              eventHandlers={{
                click: () => {
                  if (onSelectRouteType) {
                    onSelectRouteType(alt.id);
                  }
                },
              }}
            />
          );
        })}

        {/* 3. ACTIVE SELECTED ROUTE */}
        {selectedRoute && selectedRoute.coordinates.length > 1 && (
          <>
            {/* Outer Glow Halo for Selected Route */}
            <Polyline
              positions={selectedRoute.coordinates}
              pathOptions={{
                color:
                  selectedRoute.id === 'bright'
                    ? '#22D3EE'
                    : selectedRoute.id === 'lively'
                    ? '#C084FC'
                    : '#F59E0B',
                weight: 12,
                opacity: 0.35,
                lineCap: 'round',
                lineJoin: 'round',
              }}
            />
            {/* Core Solid Line */}
            <Polyline
              positions={selectedRoute.coordinates}
              pathOptions={{
                color:
                  selectedRoute.id === 'bright'
                    ? '#06B6D4'
                    : selectedRoute.id === 'lively'
                    ? '#9333EA'
                    : '#F59E0B',
                weight: 6,
                opacity: 0.95,
                lineCap: 'round',
                lineJoin: 'round',
              }}
            />
          </>
        )}

        {/* 4. COMMUNITY WARNINGS LAYER */}
        {showWarningsLayer &&
          communityWarnings.map((warn) => (
            <Marker
              key={warn.id}
              position={warn.coordinates}
              icon={getWarningIcon(warn.category)}
              eventHandlers={{
                click: () => onSelectWarning(warn),
              }}
            />
          ))}

        {/* 5. HELP POINTS LAYER */}
        {showHelpPointsLayer &&
          helpPoints.map((hp) => (
            <Marker
              key={hp.id}
              position={hp.coordinates}
              icon={getHelpPointIcon(hp.category)}
              eventHandlers={{
                click: () => onSelectHelpPoint(hp),
              }}
            />
          ))}

        {/* 6. NIGHT BUSINESSES LAYER */}
        {showBusinessLayer &&
          businesses.map((biz) => (
            <Marker
              key={biz.id}
              position={biz.coordinates}
              icon={getBusinessIcon(biz.category, biz.isSponsored)}
              eventHandlers={{
                click: () => onSelectBusiness(biz),
              }}
            />
          ))}

        {/* 7. USER CURRENT LOCATION */}
        {userLocation && (
          <Marker position={userLocation} icon={userIcon} />
        )}

        {/* 8. ORIGIN MARKER (A) */}
        {origin && <Marker position={origin} icon={originIcon} />}

        {/* 9. DESTINATION MARKER (B) */}
        {destination && (
          <Marker position={destination} icon={destinationIcon} />
        )}
      </MapContainer>
    </div>
  );
};
