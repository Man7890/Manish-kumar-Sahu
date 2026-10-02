import React, { createContext, useContext, useState, useEffect } from 'react';
import { Destination, TripPlan, SimulationState, ImpactSummary } from '../types';
import { INITIAL_DESTINATIONS, getCrowdStatus } from '../data/destinations';
import {
  generateSmartItinerary,
  optimizeItineraryWithDiversions,
  findBestAlternative,
} from '../services/crowdEngine';
import {
  getSavedTrips,
  saveTrip,
  deleteSavedTrip,
  getStoredCurrentTrip,
  setStoredCurrentTrip,
} from '../services/storage';

interface NotificationBanner {
  id: string;
  type: 'surge' | 'balanced' | 'info';
  title: string;
  message: string;
  originalName?: string;
  alternativeName?: string;
  timestamp: string;
}

interface AppContextType {
  destinations: Destination[];
  currentTrip: TripPlan;
  savedTrips: TripPlan[];
  simulationState: SimulationState;
  activeNotification: NotificationBanner | null;
  impactStats: ImpactSummary;
  selectedDestinationId: string | null;
  setSelectedDestinationId: (id: string | null) => void;
  updateDestinationCrowd: (destinationId: string, newScore: number) => void;
  triggerCrowdSurge: (destinationId: string, surgeMagnitudePercent: number) => void;
  resetSimulation: () => void;
  setCurrentTrip: (trip: TripPlan) => void;
  generateNewTrip: (params: Parameters<typeof generateSmartItinerary>[1]) => TripPlan;
  optimizeCurrentTrip: (targetDestinationId?: string) => void;
  applySingleDiversion: (stopId: string, alternativeId: string) => void;
  saveCurrentTrip: () => void;
  removeSavedTrip: (id: string) => void;
  dismissNotification: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [destinations, setDestinations] = useState<Destination[]>(INITIAL_DESTINATIONS);
  const [selectedDestinationId, setSelectedDestinationId] = useState<string | null>('chitrakote-falls');

  // Initialize or generate default demo trip
  const [currentTrip, setCurrentTripState] = useState<TripPlan>(() => {
    const stored = getStoredCurrentTrip();
    if (stored) return stored;
    return generateSmartItinerary(INITIAL_DESTINATIONS, {
      durationDays: 3,
      travelersCount: 2,
      budget: 'moderate',
      interests: ['Waterfalls', 'Nature', 'Tribal Culture', 'Caves & Geology'],
      pace: 'balanced',
      ecoPriority: 4,
      crowdTolerance: 2,
      origin: 'Jagdalpur Airport',
    });
  });

  const [savedTrips, setSavedTrips] = useState<TripPlan[]>([]);
  const [activeNotification, setActiveNotification] = useState<NotificationBanner | null>(null);

  const [simulationState, setSimulationState] = useState<SimulationState>({
    isSimulating: false,
    activeSurgeDestinationId: null,
    surgeMagnitudePercent: 0,
    lastSurgeTimestamp: null,
    detectedOverloads: [],
  });

  const [impactStats, setImpactStats] = useState<ImpactSummary>({
    visitorsRedistributed: 524,
    co2AvoidedKg: 94.6,
    overcrowdingReductionPercent: 44,
    localRevenueBoostInr: 38200,
    fragileHabitatsProtected: 6,
  });

  // Sync saved trips from localStorage
  useEffect(() => {
    setSavedTrips(getSavedTrips());
  }, []);

  const setCurrentTrip = (trip: TripPlan) => {
    setCurrentTripState(trip);
    setStoredCurrentTrip(trip);
  };

  const updateDestinationCrowd = (destinationId: string, newScore: number) => {
    const clampedScore = Math.max(5, Math.min(100, Math.round(newScore)));
    setDestinations((prev) =>
      prev.map((dest) => {
        if (dest.id === destinationId) {
          const estimatedVisitors = Math.round((clampedScore / 100) * dest.capacity);
          return {
            ...dest,
            crowdScore: clampedScore,
            crowdStatus: getCrowdStatus(clampedScore),
            currentVisitors: estimatedVisitors,
          };
        }
        return dest;
      })
    );
  };

  const triggerCrowdSurge = (destinationId: string, surgeMagnitudePercent: number) => {
    const targetDest = destinations.find((d) => d.id === destinationId);
    if (!targetDest) return;

    const originalScore = targetDest.crowdScore;
    // Calculate new crowd score with surge
    const newScore = Math.min(98, Math.max(88, originalScore + Math.round(surgeMagnitudePercent * 0.4)));

    // Update destination crowd
    setDestinations((prev) =>
      prev.map((dest) => {
        if (dest.id === destinationId) {
          const estimatedVisitors = Math.round((newScore / 100) * dest.capacity);
          return {
            ...dest,
            crowdScore: newScore,
            crowdStatus: 'critical',
            currentVisitors: estimatedVisitors,
          };
        }
        return dest;
      })
    );

    // Find best alternative
    const altEval = findBestAlternative(
      { ...targetDest, crowdScore: newScore, crowdStatus: 'critical' },
      destinations
    );

    const suggestedAlternativeId = altEval?.alternative.id || 'tamra-ghoomar-falls';
    const suggestedAlternativeName = altEval?.alternative.name || 'Tamra Ghoomar Waterfall';

    setSimulationState({
      isSimulating: true,
      activeSurgeDestinationId: destinationId,
      surgeMagnitudePercent,
      lastSurgeTimestamp: Date.now(),
      detectedOverloads: [
        {
          destinationId,
          originalCrowd: originalScore,
          surgedCrowd: newScore,
          suggestedAlternativeId,
        },
      ],
    });

    // Notify user of detection and dynamic load balance recommendation
    setActiveNotification({
      id: `surge-${Date.now()}`,
      type: 'surge',
      title: 'Crowd Surge Detected · Load Balancing Active',
      message: `${targetDest.name} surged from ${originalScore}% to ${newScore}% capacity. RouteSetu dynamically suggests diverting to ${suggestedAlternativeName} (${altEval?.experienceMatchPercent || 88}% match, ${altEval?.crowdReductionPercent || 54}% lower crowd).`,
      originalName: targetDest.name,
      alternativeName: suggestedAlternativeName,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    // Update impact stats incrementally
    setImpactStats((prev) => ({
      visitorsRedistributed: prev.visitorsRedistributed + 85,
      co2AvoidedKg: Math.round((prev.co2AvoidedKg + 3.8) * 10) / 10,
      overcrowdingReductionPercent: Math.min(65, prev.overcrowdingReductionPercent + 3),
      localRevenueBoostInr: prev.localRevenueBoostInr + 4200,
      fragileHabitatsProtected: prev.fragileHabitatsProtected + 1,
    }));
  };

  const resetSimulation = () => {
    setDestinations(INITIAL_DESTINATIONS);
    setSimulationState({
      isSimulating: false,
      activeSurgeDestinationId: null,
      surgeMagnitudePercent: 0,
      lastSurgeTimestamp: null,
      detectedOverloads: [],
    });
    setActiveNotification({
      id: `reset-${Date.now()}`,
      type: 'info',
      title: 'Simulation Reset',
      message: 'All visitor crowd levels restored to baseline regional simulation state.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  };

  const generateNewTrip = (params: Parameters<typeof generateSmartItinerary>[1]) => {
    const newTrip = generateSmartItinerary(destinations, params);
    setCurrentTrip(newTrip);
    return newTrip;
  };

  const optimizeCurrentTrip = (targetDestinationId?: string) => {
    const { updatedTrip, diversionsApplied, details } = optimizeItineraryWithDiversions(
      currentTrip,
      destinations,
      targetDestinationId
    );

    setCurrentTrip(updatedTrip);

    if (diversionsApplied > 0) {
      setActiveNotification({
        id: `opt-${Date.now()}`,
        type: 'balanced',
        title: 'Itinerary Optimized & Load-Balanced',
        message: `Dynamic diversion applied: ${details.join('; ')}. Estimated time saved: 42 mins.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    }
  };

  const applySingleDiversion = (stopId: string, alternativeId: string) => {
    const altDest = destinations.find((d) => d.id === alternativeId);
    if (!altDest) return;

    const stopToUpdate = currentTrip.stops.find((s) => s.id === stopId);
    if (!stopToUpdate) return;

    const original = stopToUpdate.destination;
    const timeSaved = Math.max(25, Math.round((original.crowdScore - altDest.crowdScore) * 0.7));
    const co2Saved = 3.2;

    const updatedStops = currentTrip.stops.map((stop) => {
      if (stop.id === stopId) {
        return {
          ...stop,
          destinationId: altDest.id,
          destination: altDest,
          isAlternativeApplied: true,
          originalDestination: original,
          diversionReason: `Load-balanced from ${original.name} (${original.crowdScore}% crowd) to ${altDest.name} (${altDest.crowdScore}% crowd).`,
          timeSavedMinutes: timeSaved,
          co2SavedKg: co2Saved,
        };
      }
      return stop;
    });

    const updatedTrip: TripPlan = {
      ...currentTrip,
      stops: updatedStops,
      estimatedCO2Kg: Math.max(8, Math.round((currentTrip.estimatedCO2Kg - co2Saved) * 10) / 10),
      overallEcoScore: Math.min(99, currentTrip.overallEcoScore + 4),
      averageCrowdScore: Math.round(
        updatedStops.reduce((sum, s) => sum + s.destination.crowdScore, 0) / updatedStops.length
      ),
    };

    setCurrentTrip(updatedTrip);

    setActiveNotification({
      id: `applied-${Date.now()}`,
      type: 'balanced',
      title: 'Alternative Diversion Confirmed',
      message: `Swapped ${original.name} with ${altDest.name}. Crowd reduced by ${original.crowdScore - altDest.crowdScore}%.`,
      originalName: original.name,
      alternativeName: altDest.name,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  };

  const saveCurrentTrip = () => {
    saveTrip(currentTrip);
    setSavedTrips(getSavedTrips());
    setActiveNotification({
      id: `saved-${Date.now()}`,
      type: 'info',
      title: 'Itinerary Saved',
      message: `"${currentTrip.title}" has been saved to your local browser storage.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  };

  const removeSavedTrip = (id: string) => {
    deleteSavedTrip(id);
    setSavedTrips(getSavedTrips());
  };

  const dismissNotification = () => {
    setActiveNotification(null);
  };

  return (
    <AppContext.Provider
      value={{
        destinations,
        currentTrip,
        savedTrips,
        simulationState,
        activeNotification,
        impactStats,
        selectedDestinationId,
        setSelectedDestinationId,
        updateDestinationCrowd,
        triggerCrowdSurge,
        resetSimulation,
        setCurrentTrip,
        generateNewTrip,
        optimizeCurrentTrip,
        applySingleDiversion,
        saveCurrentTrip,
        removeSavedTrip,
        dismissNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
