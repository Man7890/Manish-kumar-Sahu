import React, { lazy, Suspense, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NotificationBanner } from './components/NotificationBanner';

import { TripPlan } from './types';

// Keep the initial landing bundle small; map, charts and PDF export are loaded on demand.
const LandingPage = lazy(() => import('./pages/LandingPage').then((m) => ({ default: m.LandingPage })));
const PlannerPage = lazy(() => import('./pages/PlannerPage').then((m) => ({ default: m.PlannerPage })));
const ItineraryPage = lazy(() => import('./pages/ItineraryPage').then((m) => ({ default: m.ItineraryPage })));
const LiveMapPage = lazy(() => import('./pages/LiveMapPage').then((m) => ({ default: m.LiveMapPage })));
const CommandCenterPage = lazy(() => import('./pages/CommandCenterPage').then((m) => ({ default: m.CommandCenterPage })));
const SimulatorPage = lazy(() => import('./pages/SimulatorPage').then((m) => ({ default: m.SimulatorPage })));
const ImpactPage = lazy(() => import('./pages/ImpactPage').then((m) => ({ default: m.ImpactPage })));
const SavedTripsPage = lazy(() => import('./pages/SavedTripsPage').then((m) => ({ default: m.SavedTripsPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const DestinationDetailPage = lazy(() => import('./pages/DestinationDetailPage').then((m) => ({ default: m.DestinationDetailPage })));

const PageFallback = () => (
  <div className="min-h-[40vh] flex items-center justify-center text-sm text-stone-600" role="status">
    Loading RouteSetu…
  </div>
);

function MainApp() {
  const [currentTab, setCurrentTab] = useState<string>('landing');
  const [selectedDestId, setSelectedDestId] = useState<string>('chitrakote-falls');
  const { setCurrentTrip, setSelectedDestinationId } = useApp();

  const handleSelectDestination = (destId: string) => {
    setSelectedDestId(destId);
    setSelectedDestinationId(destId);
    setCurrentTab('destination-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadSavedTrip = (trip: TripPlan) => {
    setCurrentTrip(trip);
    setCurrentTab('itinerary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTab = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F5] text-slate-800">
      {/* Top Banner for Active Surges & Optimizations */}
      <NotificationBanner
        onNavigateToSimulator={() => navigateTab('simulator')}
        onNavigateToItinerary={() => navigateTab('itinerary')}
      />

      {/* 3-Zone Global Navbar */}
      <Navbar currentTab={currentTab} setCurrentTab={navigateTab} />

      {/* Main Viewport Body */}
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
        {currentTab === 'landing' && (
          <LandingPage
            onNavigate={navigateTab}
            onSelectDestination={handleSelectDestination}
          />
        )}

        {currentTab === 'plan' && (
          <PlannerPage onPlanGenerated={() => navigateTab('itinerary')} />
        )}

        {currentTab === 'itinerary' && (
          <ItineraryPage
            onNavigateToSimulator={() => navigateTab('simulator')}
            onNavigateToMap={() => navigateTab('map')}
          />
        )}

        {currentTab === 'map' && (
          <LiveMapPage
            onNavigateToDetail={handleSelectDestination}
            onNavigateToSimulator={() => navigateTab('simulator')}
          />
        )}

        {currentTab === 'dashboard' && (
          <CommandCenterPage
            onNavigateToSimulator={() => navigateTab('simulator')}
            onNavigateToMap={() => navigateTab('map')}
          />
        )}

        {currentTab === 'simulator' && (
          <SimulatorPage
            onNavigateToItinerary={() => navigateTab('itinerary')}
            onNavigateToCommandCenter={() => navigateTab('dashboard')}
          />
        )}

        {currentTab === 'impact' && (
          <ImpactPage
            onNavigateToPlan={() => navigateTab('plan')}
            onNavigateToSimulator={() => navigateTab('simulator')}
          />
        )}

        {currentTab === 'saved' && (
          <SavedTripsPage
            onLoadTrip={handleLoadSavedTrip}
            onNavigateToPlan={() => navigateTab('plan')}
          />
        )}

        {currentTab === 'about' && (
          <AboutPage
            onNavigateToPlan={() => navigateTab('plan')}
            onNavigateToSimulator={() => navigateTab('simulator')}
          />
        )}

        {currentTab === 'destination-detail' && (
          <DestinationDetailPage
            destinationId={selectedDestId}
            onBack={() => navigateTab('map')}
            onNavigateToSimulator={(destId) => {
              setSelectedDestId(destId);
              navigateTab('simulator');
            }}
            onNavigateToItinerary={() => navigateTab('itinerary')}
          />
        )}
        </Suspense>
      </main>

      {/* Global Footer */}
      <Footer onNavigate={navigateTab} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
