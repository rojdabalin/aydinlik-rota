'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Navbar } from '../components/Navbar';
import { MapWrapper } from '../components/MapWrapper';
import { RoutePlanner } from '../components/RoutePlanner';
import { RouteComparisonCard } from '../components/RouteComparisonCard';
import { LayerControls } from '../components/LayerControls';
import { StreetDetailModal } from '../components/StreetDetailModal';
import { EvaluationModal } from '../components/EvaluationModal';
import { BusinessDetailModal } from '../components/BusinessDetailModal';
import { AlgorithmSettingsModal } from '../components/AlgorithmSettingsModal';
import { EmergencyModal } from '../components/EmergencyModal';
import { OnboardingModal } from '../components/OnboardingModal';
import { BottomNavigation } from '../components/BottomNavigation';
import { ReportTab } from '../components/ReportTab';
import { InfoTab } from '../components/InfoTab';
import { WeatherWidget } from '../components/WeatherWidget';
import { HelpPointsModal } from '../components/HelpPointsModal';
import { WarningDetailModal } from '../components/WarningDetailModal';
import { WalkingNavigationHUD } from '../components/WalkingNavigationHUD';
import { ShareJourneyModal } from '../components/ShareJourneyModal';
import { TripEvaluationModal } from '../components/TripEvaluationModal';
import { TripSummaryCard } from '../components/TripSummaryCard';
import { StorageService } from '../services/storageService';
import { ShareService } from '../services/shareService';
import {
  calculateThreeAlternativeRoutes,
} from '../services/routeService';
import { fetchLiveWeather } from '../services/weatherService';
import { getNearbyHelpPoints } from '../services/helpPointsService';
import {
  ActiveTab,
  AlgorithmWeights,
  Business,
  CommunityWarning,
  HelpPoint,
  LightingLevel,
  LivelinessLevel,
  LiveWalkingState,
  RouteOption,
  RouteType,
  SharedJourney,
  Street,
  StreetEvaluation,
  WarningCategory,
  WeatherInfo,
} from '../types';
import { KADIKOY_CENTER } from '../data/kadikoyData';

export default function HomePage() {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<ActiveTab>('map');

  // Core Data
  const [streets, setStreets] = useState<Street[]>([]);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [evaluations, setEvaluations] = useState<StreetEvaluation[]>([]);
  const [communityWarnings, setCommunityWarnings] = useState<CommunityWarning[]>([]);
  const [helpPoints, setHelpPoints] = useState<HelpPoint[]>([]);
  const [weights, setWeights] = useState<AlgorithmWeights>(StorageService.getWeights());

  // Weather State
  const [weather, setWeather] = useState<WeatherInfo | null>(null);
  const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(false);

  // Map View State
  const [mapCenter, setMapCenter] = useState<[number, number]>([41.055, 29.05]);
  const [mapZoom, setMapZoom] = useState<number>(11);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);

  // Layers Toggles
  const [showStreetLayer, setShowStreetLayer] = useState<boolean>(false);
  const [showBusinessLayer, setShowBusinessLayer] = useState<boolean>(false);
  const [showHelpPointsLayer, setShowHelpPointsLayer] = useState<boolean>(false);
  const [showWarningsLayer, setShowWarningsLayer] = useState<boolean>(false);

  // Locations & Route Pickers
  const [origin, setOrigin] = useState<[number, number] | null>(null);
  const [originName, setOriginName] = useState<string>('');
  const [destination, setDestination] = useState<[number, number] | null>(null);
  const [destinationName, setDestinationName] = useState<string>('');
  const [mapPickMode, setMapPickMode] = useState<'origin' | 'destination' | null>(null);
  const [routeError, setRouteError] = useState<string>('');
  const routeRequestId = useRef(0);

  // 3 Calculated Routes
  const [shortestRoute, setShortestRoute] = useState<RouteOption | null>(null);
  const [brightRoute, setBrightRoute] = useState<RouteOption | null>(null);
  const [livelyRoute, setLivelyRoute] = useState<RouteOption | null>(null);
  const [selectedRouteType, setSelectedRouteType] = useState<RouteType>('bright');
  const [isCalculatingRoute, setIsCalculatingRoute] = useState<boolean>(false);

  // Live Walking Mode State
  const [liveWalkingState, setLiveWalkingState] = useState<LiveWalkingState>({
    isActive: false,
    originName: '',
    originCoord: [0, 0],
    destinationName: '',
    targetCoord: [0, 0],
    routeOption: null as any,
    remainingDistanceMeters: 0,
    remainingDurationMinutes: 0,
    currentStepText: '',
    isOffRoute: false,
    startTime: 0,
  });

  // Feature 1: Shared Journey State & Modal
  const [activeSharedJourney, setActiveSharedJourney] = useState<SharedJourney | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);

  // Feature 2: Post-Trip Evaluation & Summary State & Modals
  const [completedTripData, setCompletedTripData] = useState<{
    tripId: string;
    routeType: RouteType;
    originName: string;
    destinationName: string;
    distanceMeters: number;
    durationMinutes: number;
    isEvaluated: boolean;
  } | null>(null);
  const [isTripEvaluationModalOpen, setIsTripEvaluationModalOpen] = useState<boolean>(false);
  const [isTripSummaryOpen, setIsTripSummaryOpen] = useState<boolean>(false);

  // Modals & Panels
  const [selectedStreet, setSelectedStreet] = useState<Street | null>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [selectedWarning, setSelectedWarning] = useState<CommunityWarning | null>(null);
  const [isHelpPointsModalOpen, setIsHelpPointsModalOpen] = useState<boolean>(false);
  const [isEvaluationModalOpen, setIsEvaluationModalOpen] = useState<boolean>(false);
  const [streetForEvaluation, setStreetForEvaluation] = useState<Street | null>(null);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState<boolean>(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);

  // Load Initial Data, Sync Supabase & Fetch Live Weather
  useEffect(() => {
    const loadedStreets = StorageService.getStreets();
    const loadedBusinesses = StorageService.getBusinesses();
    const loadedEvaluations = StorageService.getEvaluations();
    const loadedWarnings = StorageService.getWarnings();
    const loadedWeights = StorageService.getWeights();

    setStreets(loadedStreets);
    setBusinesses(loadedBusinesses);
    setEvaluations(loadedEvaluations);
    setCommunityWarnings(loadedWarnings);
    setWeights(loadedWeights);

    // Sync live community data from Supabase
    StorageService.syncFromSupabase().then((synced) => {
      setStreets(synced.streets);
      setCommunityWarnings(synced.warnings);
      setEvaluations(synced.evaluations);
    });

    const initialHps = getNearbyHelpPoints([41.055, 29.05]);
    setHelpPoints(initialHps);

    setIsWeatherLoading(true);
    fetchLiveWeather(41.055, 29.05, 'İstanbul')
      .then((w) => setWeather(w))
      .finally(() => setIsWeatherLoading(false));

    if (!StorageService.hasSeenOnboarding()) {
      setIsOnboardingOpen(true);
    }
  }, []);

  // Update Help Points when user location changes
  useEffect(() => {
    if (userLocation) {
      setHelpPoints(getNearbyHelpPoints(userLocation));
    }
  }, [userLocation]);

  // Recalculate 3 alternative routes
  const handleCalculateRoute = useCallback(async () => {
    if (!origin || !destination) return;
    const requestId = ++routeRequestId.current;
    setIsCalculatingRoute(true);
    setRouteError('');

    try {
      const result = await calculateThreeAlternativeRoutes(
        origin,
        destination,
        streets,
        weights
      );
      if (requestId !== routeRequestId.current) return;
      setShortestRoute(result.shortest);
      setBrightRoute(result.bright);
      setLivelyRoute(result.lively);
      setSelectedRouteType('shortest');
      setRouteError('');
    } catch (err) {
      console.error('Route calculation error:', err);
      if (requestId !== routeRequestId.current) return;
      setShortestRoute(null);
      setBrightRoute(null);
      setLivelyRoute(null);
      setRouteError(err instanceof Error ? err.message : 'Rota hesaplanamadı.');
    } finally {
      if (requestId === routeRequestId.current) setIsCalculatingRoute(false);
    }
  }, [origin, destination, streets, weights]);

  useEffect(() => {
    routeRequestId.current++;
    setIsCalculatingRoute(false);
    setShortestRoute(null);
    setBrightRoute(null);
    setLivelyRoute(null);
    setRouteError('');
  }, [origin, destination]);

  // Geolocation Request
  const handleLocateUser = () => {
    if (!navigator.geolocation) {
      alert('Cihazınız konum özelliğini desteklemiyor.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        const userCoord: [number, number] = [
          pos.coords.latitude,
          pos.coords.longitude,
        ];
        setUserLocation(userCoord);
        setMapCenter(userCoord);
        setMapZoom(16);

        fetchLiveWeather(userCoord[0], userCoord[1], 'Konumunuz').then((w) => {
          if (w) setWeather(w);
        });
      },
      (err) => {
        setIsLocating(false);
        console.warn('Geolocation denied or failed:', err);
        alert(
          'Konum erişimine izin verilmedi. Manuel olarak listeden veya harita üzerinden başlangıç noktası seçebilirsiniz.'
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  // Set User Location as Origin
  const handleUseCurrentLocationForOrigin = () => {
    if (!navigator.geolocation) {
      alert('Cihazınız konum özelliğini desteklemiyor.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        const userCoord: [number, number] = [
          pos.coords.latitude,
          pos.coords.longitude,
        ];
        setUserLocation(userCoord);
        setOrigin(userCoord);
        setOriginName('Mevcut Konumum (GPS)');
        setMapCenter(userCoord);
      },
      () => {
        setIsLocating(false);
        alert(
          'Konum alınamadı. Manuel olarak listeden bir başlangıç noktası seçebilirsiniz.'
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Swap Locations
  const handleSwapLocations = () => {
    const tempCoord = origin;
    const tempName = originName;
    setOrigin(destination);
    setOriginName(destinationName);
    setDestination(tempCoord);
    setDestinationName(tempName);
  };

  // Start Live Walking Navigation
  const handleStartWalking = (route: RouteOption) => {
    const firstStreet = route.segments[0]?.streetName || 'Rota';
    setLiveWalkingState({
      isActive: true,
      originName: originName || 'Başlangıç',
      originCoord: origin || KADIKOY_CENTER,
      destinationName: destinationName || 'Varış',
      targetCoord: destination || KADIKOY_CENTER,
      routeOption: route,
      remainingDistanceMeters: route.distanceMeters,
      remainingDurationMinutes: route.durationMinutes,
      currentStepText: `${firstStreet} boyunca ilerleyin.`,
      isOffRoute: false,
      startTime: Date.now(),
    });
  };

  // End Live Walking Navigation
  const handleEndWalking = () => {
    if (confirm('Yürüyüş modunu sonlandırmak istiyor musunuz?')) {
      setLiveWalkingState((prev) => ({ ...prev, isActive: false }));
    }
  };

  // Complete Journey
  const handleCompleteTrip = async () => {
    const activeRouteOption = liveWalkingState.routeOption || activeRoute;
    const tripId = activeSharedJourney ? activeSharedJourney.id : `trip-${Date.now()}`;

    if (activeSharedJourney) {
      await ShareService.updateJourneyStatus(activeSharedJourney.id, 'completed');
    }

    const tripData = {
      tripId,
      routeType: activeRouteOption?.id || selectedRouteType,
      originName: liveWalkingState.originName || originName,
      destinationName: liveWalkingState.destinationName || destinationName,
      distanceMeters: activeRouteOption?.distanceMeters ?? 0,
      durationMinutes: activeRouteOption?.durationMinutes ?? 0,
      isEvaluated: false,
    };

    setCompletedTripData(tripData);
    setLiveWalkingState((prev) => ({ ...prev, isActive: false }));
    setIsTripEvaluationModalOpen(true);
  };

  // Handle new street evaluation submit
  const handleSubmitEvaluation = async (
    streetId: string,
    lighting: LightingLevel,
    liveliness: LivelinessLevel,
    comment?: string,
    warningCategory?: WarningCategory
  ) => {
    const res = await StorageService.addEvaluation(
      streetId,
      lighting,
      liveliness,
      comment,
      warningCategory
    );
    if (res.success && res.updatedStreet) {
      const updatedList = streets.map((s) =>
        s.id === streetId ? res.updatedStreet! : s
      );
      setStreets(updatedList);
      setEvaluations(StorageService.getEvaluations());
      setCommunityWarnings(StorageService.getWarnings());

      if (origin && destination) {
        calculateThreeAlternativeRoutes(origin, destination, updatedList, weights)
          .then((routes) => {
            setShortestRoute(routes.shortest);
            setBrightRoute(routes.bright);
            setLivelyRoute(routes.lively);
          })
          .catch((err) => {
            console.error('Route recalculation error:', err);
            setShortestRoute(null);
            setBrightRoute(null);
            setLivelyRoute(null);
            setRouteError(err instanceof Error ? err.message : 'Rota hesaplanamadı.');
          });
      }
    }
    return res;
  };

  // Confirm Community Warning
  const handleConfirmWarning = async (warningId: string) => {
    const res = await StorageService.confirmWarning(warningId);
    if (res.success) {
      setCommunityWarnings(StorageService.getWarnings());
    }
    return res;
  };

  // Reset to default demo
  const handleResetDemo = () => {
    if (confirm('Tüm kayıtlı bildirimler, uyarılar ve özel ayarlar sıfırlanacak. Onaylıyor musunuz?')) {
      StorageService.resetToDemo();
      setStreets(StorageService.getStreets());
      setEvaluations(StorageService.getEvaluations());
      setCommunityWarnings(StorageService.getWarnings());
      setWeights(StorageService.getWeights());
      setActiveSharedJourney(null);
      setCompletedTripData(null);
      alert('Demo verileri başarıyla sıfırlandı.');
    }
  };

  // Active route & alternatives for map rendering
  const activeRoute =
    (selectedRouteType === 'bright'
      ? brightRoute
      : selectedRouteType === 'lively'
        ? livelyRoute
        : shortestRoute) ?? shortestRoute;

  const alternateRoutes = [brightRoute, livelyRoute, shortestRoute].filter(
    (r): r is RouteOption => Boolean(r && r.id !== selectedRouteType)
  );

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden bg-navy-950">
      {/* 1. Header Navbar */}
      <Navbar
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        onOpenEmergency={() => setIsEmergencyModalOpen(true)}
        onOpenHelp={() => setIsOnboardingOpen(true)}
      />

      {/* 2. Main Content Area */}
      <main className="relative flex-1 w-full h-[calc(100vh-60px)] overflow-hidden">
        {/* TAB 1: HARİTA (MAP & ROUTING) */}
        {activeTab === 'map' && (
          <div className="relative w-full h-full">
            <div className="absolute inset-0 z-0">
              <MapWrapper
                center={mapCenter}
                zoom={mapZoom}
                origin={origin}
                destination={destination}
                userLocation={userLocation}
                selectedRoute={activeRoute}
                alternativeRoutes={alternateRoutes}
                streets={streets}
                businesses={businesses}
                helpPoints={helpPoints}
                communityWarnings={communityWarnings}
                showStreetLayer={showStreetLayer}
                showBusinessLayer={showBusinessLayer}
                showHelpPointsLayer={showHelpPointsLayer}
                showWarningsLayer={showWarningsLayer}
                walkingState={liveWalkingState}
                onSelectStreet={(st) => setSelectedStreet(st)}
                onSelectBusiness={(biz) => setSelectedBusiness(biz)}
                onSelectHelpPoint={() => {
                  setSelectedBusiness(null);
                  setIsHelpPointsModalOpen(true);
                }}
                onSelectWarning={(w) => setSelectedWarning(w)}
                onSelectRouteType={(type) => setSelectedRouteType(type)}
                onMapClick={(point) => {
                  if (!mapPickMode) return;
                  const name = `Harita noktası (${point[0].toFixed(5)}, ${point[1].toFixed(5)})`;
                  if (mapPickMode === 'origin') {
                    setOrigin(point);
                    setOriginName(name);
                  } else {
                    setDestination(point);
                    setDestinationName(name);
                  }
                  setMapPickMode(null);
                  setMapCenter(point);
                }}
              />
            </div>

            {/* Top Bar: Weather Widget */}
            <div className="absolute top-2.5 left-3 z-20 pointer-events-auto">
              <WeatherWidget
                weather={weather}
                isLoading={isWeatherLoading}
                onRefresh={() => {
                  setIsWeatherLoading(true);
                  fetchLiveWeather(mapCenter[0], mapCenter[1], 'Harita konumu')
                    .then((w) => setWeather(w))
                    .finally(() => setIsWeatherLoading(false));
                }}
              />
            </div>

            {/* Top Floating Route Planner */}
            <div className="absolute top-12 left-3 right-16 sm:right-auto sm:w-[410px] z-10 pointer-events-auto">
              <RoutePlanner
                origin={origin}
                originName={originName}
                destination={destination}
                destinationName={destinationName}
                onSelectOrigin={(coord, name) => {
                  setOrigin(coord);
                  setOriginName(name);
                  setMapCenter(coord);
                  setMapZoom(14);
                  fetchLiveWeather(coord[0], coord[1], 'Seçilen konum').then(setWeather);
                }}
                onSelectDestination={(coord, name) => {
                  setDestination(coord);
                  setDestinationName(name);
                  setMapCenter(coord);
                  setMapZoom(14);
                }}
                onSwapLocations={handleSwapLocations}
                onUseCurrentLocationForOrigin={handleUseCurrentLocationForOrigin}
                onPickOnMap={(which) => setMapPickMode(which)}
                isLocating={isLocating}
                onCalculateRoute={handleCalculateRoute}
                isCalculating={isCalculatingRoute}
              />
            </div>

            {mapPickMode && (
              <div className="absolute left-3 top-72 z-20 bg-cyan-950 border border-cyan-400 rounded-xl px-3 py-2 text-xs text-white max-w-xs shadow-xl">
                Haritaya dokun: {mapPickMode === 'origin' ? 'başlangıç' : 'varış'} noktasını seçiyorsun.
                <button
                  type="button"
                  onClick={() => setMapPickMode(null)}
                  className="ml-3 text-cyan-300 underline"
                >
                  İptal
                </button>
              </div>
            )}
            {routeError && (
              <div
                role="alert"
                className="absolute left-3 right-3 sm:right-auto sm:max-w-md top-72 z-20 bg-rose-950/95 border border-rose-500 rounded-xl p-3 text-xs text-rose-100 shadow-xl"
              >
                {routeError}
                <button
                  type="button"
                  onClick={() => setRouteError('')}
                  className="ml-3 underline"
                >
                  Kapat
                </button>
              </div>
            )}

            {/* Right Floating Layer & Location Controls */}
            <LayerControls
              showStreetLayer={showStreetLayer}
              setShowStreetLayer={setShowStreetLayer}
              showBusinessLayer={showBusinessLayer}
              setShowBusinessLayer={setShowBusinessLayer}
              showHelpPointsLayer={showHelpPointsLayer}
              setShowHelpPointsLayer={setShowHelpPointsLayer}
              showWarningsLayer={showWarningsLayer}
              setShowWarningsLayer={setShowWarningsLayer}
              onOpenHelpPoints={() => setIsHelpPointsModalOpen(true)}
              onLocateUser={handleLocateUser}
              isLocating={isLocating}
            />

            {/* Active Live Walking HUD */}
            {liveWalkingState.isActive && (
              <WalkingNavigationHUD
                state={liveWalkingState}
                onEndWalk={handleEndWalking}
                onCompleteTrip={handleCompleteTrip}
                onShareJourney={() => setIsShareModalOpen(true)}
                onRecalculateRoute={handleCalculateRoute}
              />
            )}

            {/* Bottom Expandable Route Results Drawer */}
            {shortestRoute && !liveWalkingState.isActive && (
              <div className="absolute bottom-16 sm:bottom-20 left-3 right-3 sm:left-auto sm:right-6 sm:w-[430px] z-20 pointer-events-auto animate-slide-up">
                <RouteComparisonCard
                  shortestRoute={shortestRoute}
                  brightRoute={brightRoute}
                  livelyRoute={livelyRoute}
                  selectedRouteType={selectedRouteType}
                  onSelectRouteType={(type) => setSelectedRouteType(type)}
                  onStartWalking={handleStartWalking}
                  onShareJourney={() => setIsShareModalOpen(true)}
                  onClose={() => {
                    setShortestRoute(null);
                    setBrightRoute(null);
                    setLivelyRoute(null);
                  }}
                />
              </div>
            )}
          </div>
        )}

        {/* TAB 2: BİLDİRİM YAP (COMMUNITY REPORTING & WARNINGS) */}
        {activeTab === 'report' && (
          <div className="w-full h-full overflow-y-auto">
            <ReportTab
              streets={streets}
              evaluations={evaluations}
              onSubmitEvaluation={handleSubmitEvaluation}
            />
          </div>
        )}

        {/* TAB 3: BİLGİ & GÜVENLİK */}
        {activeTab === 'info' && (
          <div className="w-full h-full overflow-y-auto">
            <InfoTab
              onResetDemo={handleResetDemo}
              onOpenSettings={() => setIsSettingsModalOpen(true)}
            />
          </div>
        )}
      </main>

      {/* 3. Mobile Bottom 3-Tab Navigation Bar */}
      <BottomNavigation
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
      />

      {/* 4. Modals */}
      {activeRoute && (
        <ShareJourneyModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          originName={originName || 'Başlangıç'}
          originCoord={origin || KADIKOY_CENTER}
          destinationName={destinationName || 'Varış'}
          destinationCoord={destination || KADIKOY_CENTER}
          route={activeRoute}
          existingJourney={activeSharedJourney}
          onJourneyCreated={(j) => setActiveSharedJourney(j)}
        />
      )}

      {completedTripData && (
        <TripEvaluationModal
          isOpen={isTripEvaluationModalOpen}
          onClose={() => {
            setIsTripEvaluationModalOpen(false);
            setIsTripSummaryOpen(true);
          }}
          tripId={completedTripData.tripId}
          routeType={completedTripData.routeType}
          originName={completedTripData.originName}
          destinationName={completedTripData.destinationName}
          distanceMeters={completedTripData.distanceMeters}
          durationMinutes={completedTripData.durationMinutes}
          onEvaluationCompleted={() => {
            setCompletedTripData((prev) => (prev ? { ...prev, isEvaluated: true } : null));
            setIsTripEvaluationModalOpen(false);
            setIsTripSummaryOpen(true);
          }}
        />
      )}

      {completedTripData && isTripSummaryOpen && (
        <TripSummaryCard
          originName={completedTripData.originName}
          destinationName={completedTripData.destinationName}
          distanceMeters={completedTripData.distanceMeters}
          durationMinutes={completedTripData.durationMinutes}
          routeType={completedTripData.routeType}
          isEvaluated={completedTripData.isEvaluated}
          onOpenEvaluation={() => {
            setIsTripSummaryOpen(false);
            setIsTripEvaluationModalOpen(true);
          }}
          onReturnToMap={() => {
            setIsTripSummaryOpen(false);
            setCompletedTripData(null);
            setShortestRoute(null);
            setBrightRoute(null);
            setLivelyRoute(null);
          }}
        />
      )}

      {selectedStreet && (
        <StreetDetailModal
          street={selectedStreet}
          onClose={() => setSelectedStreet(null)}
          onOpenReport={(st) => {
            setStreetForEvaluation(st);
            setIsEvaluationModalOpen(true);
          }}
        />
      )}

      {isEvaluationModalOpen && (
        <EvaluationModal
          street={streetForEvaluation}
          streets={streets}
          onClose={() => {
            setIsEvaluationModalOpen(false);
            setStreetForEvaluation(null);
          }}
          onSubmit={handleSubmitEvaluation}
        />
      )}

      {selectedWarning && (
        <WarningDetailModal
          warning={selectedWarning}
          onClose={() => setSelectedWarning(null)}
          onConfirmWarning={handleConfirmWarning}
        />
      )}

      <HelpPointsModal
        helpPoints={helpPoints}
        isOpen={isHelpPointsModalOpen}
        onClose={() => setIsHelpPointsModalOpen(false)}
        onSelectHelpPoint={(hp) => {
          setMapCenter(hp.coordinates);
          setMapZoom(17);
        }}
        onRouteToHelpPoint={(hp) => {
          setDestination(hp.coordinates);
          setDestinationName(hp.name);
          setActiveTab('map');
        }}
      />

      {selectedBusiness && (
        <BusinessDetailModal
          business={selectedBusiness}
          onClose={() => setSelectedBusiness(null)}
          onSetAsDestination={(biz) => {
            setDestination(biz.coordinates);
            setDestinationName(biz.name);
            setActiveTab('map');
          }}
        />
      )}

      {isSettingsModalOpen && (
        <AlgorithmSettingsModal
          weights={weights}
          onSaveWeights={(newWeights) => {
            setWeights(newWeights);
            StorageService.saveWeights(newWeights);
            if (origin && destination) {
              calculateThreeAlternativeRoutes(origin, destination, streets, newWeights)
                .then((routes) => {
                  setShortestRoute(routes.shortest);
                  setBrightRoute(routes.bright);
                  setLivelyRoute(routes.lively);
                })
                .catch((err) => {
                  console.error('Route recalculation error:', err);
                  setShortestRoute(null);
                  setBrightRoute(null);
                  setLivelyRoute(null);
                  setRouteError(err instanceof Error ? err.message : 'Rota hesaplanamadı.');
                });
            }
          }}
          onClose={() => setIsSettingsModalOpen(false)}
        />
      )}

      <EmergencyModal
        isOpen={isEmergencyModalOpen}
        userLocation={userLocation}
        onClose={() => setIsEmergencyModalOpen(false)}
        onOpenHelpPoints={() => setIsHelpPointsModalOpen(true)}
      />

      <OnboardingModal
        isOpen={isOnboardingOpen}
        onFinish={() => {
          setIsOnboardingOpen(false);
          StorageService.setSeenOnboarding(true);
        }}
      />
    </div>
  );
}