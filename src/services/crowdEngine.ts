import { Destination, ItineraryStop, TripPlan } from '../types';
import { getCrowdStatus } from '../data/destinations';

export interface LoadBalancingEvaluation {
  alternative: Destination;
  alternativeScore: number; // 0-100
  experienceMatchPercent: number;
  crowdReductionPercent: number;
  timeSavedMinutes: number;
  distanceDeltaKm: number;
  co2SavedKg: number;
  environmentalPressureReliefPercent: number;
  localEconomicScore: number;
  whyExplanation: string[];
}

/**
 * Calculates Haversine distance in km between two GPS coordinates
 */
export function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

/**
 * Evaluates best alternative for an overloaded destination
 */
export function findBestAlternative(
  overloaded: Destination,
  allDestinations: Destination[],
  currentStops: ItineraryStop[] = []
): LoadBalancingEvaluation | null {
  const currentStopIds = new Set(currentStops.map((s) => s.destinationId));
  const candidatePool = allDestinations.filter(
    (d) => d.id !== overloaded.id && !currentStopIds.has(d.id)
  );

  if (candidatePool.length === 0) return null;

  const evaluations: LoadBalancingEvaluation[] = candidatePool.map((candidate) => {
    // 1. Category / Experience Match (30%)
    let categoryMatch = candidate.category === overloaded.category ? 95 : 60;
    const commonTags = candidate.tags.filter((t) => overloaded.tags.includes(t));
    const tagMatchBonus = Math.min(15, commonTags.length * 5);
    const experienceMatch = Math.min(100, categoryMatch + tagMatchBonus);

    // 2. Crowd Availability (25%) -> Higher when candidate crowd is low
    // candidate.crowdScore ranges 0-100. Lower is better.
    const crowdAvailability = Math.max(0, 100 - candidate.crowdScore);
    const crowdReductionPercent = Math.max(0, overloaded.crowdScore - candidate.crowdScore);

    // 3. Proximity / Distance (15%)
    const distanceKm = calculateDistanceKm(
      overloaded.latitude,
      overloaded.longitude,
      candidate.latitude,
      candidate.longitude
    );
    // Score decays as distance exceeds 30km
    const distanceScore = Math.max(10, 100 - distanceKm * 2);

    // 4. Weather Suitability (10%)
    const weatherScore = candidate.weather?.suitabilityScore || 80;

    // 5. Environmental Relief (10%)
    // If overloaded has high environmental sensitivity, divert to lower pressure or high ecoScore
    const environmentalReliefPercent = Math.max(
      5,
      Math.round(((overloaded.environmentalSensitivity * (overloaded.crowdScore / 100)) / 100) * 40)
    );
    const ecoScoreFactor = candidate.ecoScore;

    // 6. Local Economic Opportunity (10%)
    const localEconFactor = candidate.localEconomyScore;

    // Weighted composite score (0 - 100)
    const compositeScore =
      experienceMatch * 0.3 +
      crowdAvailability * 0.25 +
      distanceScore * 0.15 +
      weatherScore * 0.1 +
      ecoScoreFactor * 0.1 +
      localEconFactor * 0.1;

    const normalizedScore = Math.min(100, Math.max(10, Math.round(compositeScore)));

    // Saved time calculation (avoids entrance bottlenecks + parking wait, minus extra transit)
    const bottleneckWaitMinutes = Math.round((overloaded.crowdScore / 100) * 60);
    const travelTimeMinutes = Math.round((distanceKm / 45) * 60);
    const timeSavedMinutes = Math.max(15, bottleneckWaitMinutes - travelTimeMinutes + 25);

    // Estimated CO2 delta: Saved idling in queue vs driving delta
    // Idling at overloaded site = ~0.8kg CO2/hr, transit emission = ~0.14kg/km
    const queueCO2Avoided = (bottleneckWaitMinutes / 60) * 1.2;
    const extraTransitCO2 = (distanceKm / 100) * 8.5; // vehicle average
    const co2SavedKg = Math.max(0.8, Math.round((queueCO2Avoided + 2.4 - extraTransitCO2) * 10) / 10);

    const whyExplanation = [
      `${experienceMatch}% experience & landscape similarity`,
      `${crowdReductionPercent}% lower crowd density (${candidate.crowdScore}% vs ${overloaded.crowdScore}%)`,
      `+${Math.round(distanceKm)} km scenic detour with zero parking congestion`,
      `Optimal micro-climate (${candidate.weather.tempC}°C, ${candidate.weather.condition})`,
      `${candidate.localEconomyScore}/100 local artisan & community economic opportunity`,
      `${environmentalReliefPercent}% environmental pressure relief on fragile habitat`,
    ];

    return {
      alternative: candidate,
      alternativeScore: normalizedScore,
      experienceMatchPercent: experienceMatch,
      crowdReductionPercent,
      timeSavedMinutes,
      distanceDeltaKm: Math.round(distanceKm),
      co2SavedKg,
      environmentalPressureReliefPercent: environmentalReliefPercent,
      localEconomicScore: candidate.localEconomyScore,
      whyExplanation,
    };
  });

  // Sort descending by alternative score
  evaluations.sort((a, b) => b.alternativeScore - a.alternativeScore);
  return evaluations[0] || null;
}

/**
 * Generate intelligent initial itinerary based on preferences
 */
export function generateSmartItinerary(
  allDestinations: Destination[],
  params: {
    durationDays: number;
    travelersCount: number;
    budget: 'budget' | 'moderate' | 'luxury';
    interests: string[];
    pace: 'relaxed' | 'balanced' | 'packed';
    ecoPriority: number; // 1-5
    crowdTolerance: number; // 1-5
    origin?: string;
    startDate?: string;
  }
): TripPlan {
  const stopsPerDay = params.pace === 'relaxed' ? 2 : params.pace === 'balanced' ? 3 : 4;
  const totalStopsNeeded = params.durationDays * stopsPerDay;

  // Filter and score destinations
  const scoredDestinations = allDestinations.map((d) => {
    let score = 50;

    // Interest match
    const matchingInterests = d.tags.filter((tag) =>
      params.interests.some((interest) => tag.toLowerCase().includes(interest.toLowerCase()))
    );
    score += matchingInterests.length * 20;

    // Eco Priority bias: prefer higher ecoScore and lower environmental sensitivity
    if (params.ecoPriority >= 4) {
      score += (d.ecoScore - 50) * 0.5;
      score -= (d.environmentalSensitivity - 50) * 0.3;
    }

    // Crowd Tolerance bias: penalize high crowd destinations if crowdTolerance is low
    if (params.crowdTolerance <= 2) {
      if (d.crowdScore > 75) score -= 35;
      if (d.crowdScore < 40) score += 25;
    } else {
      // If user is fine with crowds, popularity takes over
      score += d.popularityScore * 0.2;
    }

    return { destination: d, score };
  });

  scoredDestinations.sort((a, b) => b.score - a.score);

  const selectedStops: ItineraryStop[] = [];
  const hoursMap: { [day: number]: string[] } = {
    1: ['09:00', '12:30', '15:30', '18:00'],
    2: ['08:30', '11:45', '14:45', '17:30'],
    3: ['09:00', '12:00', '15:00', '17:30'],
    4: ['08:30', '11:30', '14:30', '17:00'],
    5: ['09:00', '12:00', '15:00', '17:00'],
  };

  let stopIndex = 0;
  for (let day = 1; day <= params.durationDays; day++) {
    for (let slot = 0; slot < stopsPerDay; slot++) {
      if (stopIndex < scoredDestinations.length) {
        const dest = scoredDestinations[stopIndex].destination;
        const startTime = hoursMap[day]?.[slot] || '10:00';
        const startHourInt = parseInt(startTime.split(':')[0], 10);
        const endHourInt = startHourInt + Math.floor(dest.averageVisitMinutes / 60);
        const endMin = (dest.averageVisitMinutes % 60).toString().padStart(2, '0');
        const endTime = `${endHourInt.toString().padStart(2, '0')}:${endMin}`;

        selectedStops.push({
          id: `stop-${day}-${slot + 1}-${dest.id}`,
          destinationId: dest.id,
          destination: dest,
          dayNumber: day,
          sequence: slot + 1,
          startTime,
          endTime,
          durationMinutes: dest.averageVisitMinutes,
        });
        stopIndex++;
      }
    }
  }

  // Calculate environmental and distance metrics
  let totalDistanceKm = 40; // baseline regional circuit
  for (let i = 1; i < selectedStops.length; i++) {
    const prev = selectedStops[i - 1].destination;
    const curr = selectedStops[i].destination;
    totalDistanceKm += calculateDistanceKm(
      prev.latitude,
      prev.longitude,
      curr.latitude,
      curr.longitude
    );
  }
  totalDistanceKm = Math.round(totalDistanceKm);

  // Carbon emission: approx 0.16 kg CO2 per km for average tourist taxi
  const estimatedCO2Kg = Math.round(totalDistanceKm * 0.16 * 10) / 10;

  const avgEcoScore = Math.round(
    selectedStops.reduce((sum, s) => sum + s.destination.ecoScore, 0) / (selectedStops.length || 1)
  );

  const avgCrowdScore = Math.round(
    selectedStops.reduce((sum, s) => sum + s.destination.crowdScore, 0) / (selectedStops.length || 1)
  );

  const highPressureCount = selectedStops.filter(
    (s) => s.destination.crowdScore >= 80 || s.destination.environmentalSensitivity >= 85
  ).length;

  return {
    id: `trip-${Date.now()}`,
    title: `Bastar Eco-Balanced Circuit (${params.durationDays} Days)`,
    region: 'Bastar, Chhattisgarh',
    origin: params.origin || 'Jagdalpur',
    startDate: params.startDate || new Date().toISOString().split('T')[0],
    durationDays: params.durationDays,
    travelersCount: params.travelersCount,
    budget: params.budget,
    interests: params.interests,
    pace: params.pace,
    ecoPriority: params.ecoPriority,
    crowdTolerance: params.crowdTolerance,
    stops: selectedStops,
    totalDistanceKm,
    estimatedCO2Kg,
    overallEcoScore: avgEcoScore,
    averageCrowdScore: avgCrowdScore,
    highPressureVisitedCount: highPressureCount,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Optimizes an itinerary by replacing high-crowd or surged destinations with eco-alternatives
 */
export function optimizeItineraryWithDiversions(
  trip: TripPlan,
  allDestinations: Destination[],
  targetDestinationId?: string
): { updatedTrip: TripPlan; diversionsApplied: number; details: string[] } {
  let diversionsCount = 0;
  const details: string[] = [];

  const updatedStops = trip.stops.map((stop) => {
    const isTarget = targetDestinationId ? stop.destinationId === targetDestinationId : false;
    const isOvercrowded = stop.destination.crowdScore >= 80 || stop.destination.crowdStatus === 'critical';

    if ((isTarget || (!targetDestinationId && isOvercrowded)) && !stop.isAlternativeApplied) {
      const evaluation = findBestAlternative(stop.destination, allDestinations, trip.stops);
      if (evaluation) {
        diversionsCount++;
        details.push(
          `Diverted ${stop.destination.name} (${stop.destination.crowdScore}% crowd) → ${evaluation.alternative.name} (${evaluation.alternative.crowdScore}% crowd)`
        );

        return {
          ...stop,
          destinationId: evaluation.alternative.id,
          destination: evaluation.alternative,
          isAlternativeApplied: true,
          originalDestination: stop.destination,
          diversionReason: `RouteSetu detected high crowd pressure (${stop.destination.crowdScore}% capacity). Diverted to ${evaluation.alternative.name} (${evaluation.experienceMatchPercent}% experience match, ${evaluation.crowdReductionPercent}% crowd reduction).`,
          timeSavedMinutes: evaluation.timeSavedMinutes,
          co2SavedKg: evaluation.co2SavedKg,
        };
      }
    }
    return stop;
  });

  // Re-calculate metrics
  let totalDistanceKm = 36;
  for (let i = 1; i < updatedStops.length; i++) {
    const prev = updatedStops[i - 1].destination;
    const curr = updatedStops[i].destination;
    totalDistanceKm += calculateDistanceKm(
      prev.latitude,
      prev.longitude,
      curr.latitude,
      curr.longitude
    );
  }
  totalDistanceKm = Math.round(totalDistanceKm);

  // CO2 saved from reduced congestion queues + optimized routing
  const co2Savings = updatedStops.reduce((sum, s) => sum + (s.co2SavedKg || 0), 0);
  const estimatedCO2Kg = Math.max(12, Math.round((totalDistanceKm * 0.16 - co2Savings) * 10) / 10);

  const avgEcoScore = Math.round(
    updatedStops.reduce((sum, s) => sum + s.destination.ecoScore, 0) / (updatedStops.length || 1)
  );

  const avgCrowdScore = Math.round(
    updatedStops.reduce((sum, s) => sum + s.destination.crowdScore, 0) / (updatedStops.length || 1)
  );

  const highPressureCount = updatedStops.filter(
    (s) => s.destination.crowdScore >= 80 || s.destination.environmentalSensitivity >= 85
  ).length;

  const updatedTrip: TripPlan = {
    ...trip,
    stops: updatedStops,
    totalDistanceKm,
    estimatedCO2Kg,
    overallEcoScore: Math.min(98, avgEcoScore + 6),
    averageCrowdScore: avgCrowdScore,
    highPressureVisitedCount: highPressureCount,
  };

  return { updatedTrip, diversionsApplied: diversionsCount, details };
}
