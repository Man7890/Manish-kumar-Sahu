import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NotificationBanner } from './components/NotificationBanner';

import { LandingPage } from './pages/LandingPage';
import { PlannerPage } from './pages/PlannerPage';
import { ItineraryPage } from './pages/ItineraryPage';
import { LiveMapPage } from './pages/LiveMapPage';
import { CommandCenterPage } from './pages/CommandCenterPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { ImpactPage } from './pages/ImpactPage';
import { SavedTripsPage } from './pages/SavedTripsPage';
import { AboutPage } from './pages/AboutPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { TripPlan } from './types';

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
