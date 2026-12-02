import React from 'react';
import dynamic from 'next/dynamic';
import {
  Business,
  CommunityWarning,
  HelpPoint,
  LiveWalkingState,
  RouteOption,
  Street,
} from '../types';

interface MapWrapperProps {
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

const DynamicMap = dynamic(
  () => import('./MapInner').then((mod) => mod.MapInner),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex flex-col items-center justify-center bg-navy-950 text-slate-400">
        <div className="relative w-12 h-12 mb-3">
          <div className="w-12 h-12 rounded-full border-2 border-brand-500/20 border-t-brand-400 animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="w-2.5 h-2.5 bg-brand-400 rounded-full animate-ping"></span>
          </div>
        </div>
        <span className="text-xs font-medium text-slate-300 tracking-wider">
          Harita yükleniyor...
        </span>
      </div>
    ),
  }
);

export const MapWrapper: React.FC<MapWrapperProps> = (props) => {
  return <DynamicMap {...props} />;
};
