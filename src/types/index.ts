export type CrowdStatus = 'low' | 'moderate' | 'high' | 'critical';

export interface WeatherInfo {
  tempC: number;
  condition: string;
  rainProbability: number;
  windSpeedKmh: number;
  humidity: number;
  suitabilityScore: number; // 0-100
}

export interface NearbyAlternative {
  destinationId: string;
  name: string;
  similarityScore: number; // 0-100 %
  distanceDeltaKm: number; // e.g. +14 km
  timeSavedMinutes: number; // e.g. 40 min
  environmentalReliefPercent: number; // e.g. 24%
  co2DeltaKg: number;
  whyRecommend: string;
}

export interface Destination {
  id: string;
  name: string;
  slug: string;
  category: 'waterfall' | 'cave' | 'heritage' | 'culture' | 'wildlife' | 'lake';
  description: string;
  shortDescription: string;
  latitude: number;
  longitude: number;
  region: string;
  state: string;
  capacity: number; // Maximum sustainable concurrent visitors
  currentVisitors: number;
  crowdScore: number; // 0-100
  crowdStatus: CrowdStatus;
  environmentalSensitivity: number; // 0-100 (higher = more fragile ecology)
  ecoScore: number; // 0-100 (higher = more eco-friendly facilities)
  popularityScore: number; // 0-100
  localEconomyScore: number; // 0-100 (homestays, tribal artisans, guides)
  averageVisitMinutes: number;
  bestStartHour: string; // e.g. "07:30"
  bestEndHour: string; // e.g. "11:00"
  averageCostInr: number;
  imageUrl: string;
  tags: string[];
  localOpportunities: string[];
  nearbyAlternatives: NearbyAlternative[];
  weather: WeatherInfo;
  hourlyTrends: { hour: string; crowd: number }[];
}

export interface ItineraryStop {
  id: string;
  destinationId: string;
  destination: Destination;
  dayNumber: number;
  sequence: number;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  isAlternativeApplied?: boolean;
  originalDestination?: Destination;
  diversionReason?: string;
  timeSavedMinutes?: number;
  co2SavedKg?: number;
}

export interface TripPlan {
  id: string;
  title: string;
  region: string;
  origin: string;
  startDate: string;
  durationDays: number;
  travelersCount: number;
  budget: 'budget' | 'moderate' | 'luxury';
  interests: string[];
  pace: 'relaxed' | 'balanced' | 'packed';
  ecoPriority: number; // 1 to 5
  crowdTolerance: number; // 1 to 5
  stops: ItineraryStop[];
  totalDistanceKm: number;
  estimatedCO2Kg: number;
  overallEcoScore: number;
  averageCrowdScore: number;
  highPressureVisitedCount: number;
  createdAt: string;
}

export interface SimulationState {
  isSimulating: boolean;
  activeSurgeDestinationId: string | null;
  surgeMagnitudePercent: number; // 0-100
  lastSurgeTimestamp: number | null;
  detectedOverloads: {
    destinationId: string;
    originalCrowd: number;
    surgedCrowd: number;
    suggestedAlternativeId: string;
  }[];
}

export interface ImpactSummary {
  visitorsRedistributed: number;
  co2AvoidedKg: number;
  overcrowdingReductionPercent: number;
  localRevenueBoostInr: number;
  fragileHabitatsProtected: number;
}
