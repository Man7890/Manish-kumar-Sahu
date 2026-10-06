import React from 'react';
import { 
  ArrowLeft, MapPin, Clock, CloudRain, Wind, Thermometer, ShieldCheck, 
  Sparkles, Zap, HeartHandshake, CheckCircle2, Compass 
} from 'lucide-react';
import { Destination } from '../types';
import { useApp } from '../context/AppContext';
import { CrowdMeter } from '../components/CrowdMeter';

interface DestinationDetailPageProps {
  destinationId: string;
  onBack: () => void;
  onNavigateToSimulator: (destId: string) => void;
  onNavigateToItinerary: () => void;
}

export const DestinationDetailPage: React.FC<DestinationDetailPageProps> = ({
  destinationId,
  onBack,
  onNavigateToSimulator,
  onNavigateToItinerary,
}) => {
  const { destinations, currentTrip, setCurrentTrip } = useApp();
  const destination = destinations.find((d) => d.id === destinationId) || destinations[0];

  const isInCurrentTrip = currentTrip.stops.some((s) => s.destinationId === destination.id);

  const handleAddToTrip = () => {
    if (isInCurrentTrip) return;

    const newStop = {
      id: `stop-${Date.now()}`,
      destinationId: destination.id,
      destination,
      dayNumber: 1,
      sequence: currentTrip.stops.length + 1,
      startTime: '16:00',
      endTime: '18:00',
      durationMinutes: destination.averageVisitMinutes,
    };

    setCurrentTrip({
      ...currentTrip,
      stops: [...currentTrip.stops, newStop],
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Back button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Explorer
      </button>

      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden shadow-lg border border-stone-200 bg-stone-900 min-h-[340px] flex items-end">
        <img
          src={destination.imageUrl}
          alt={destination.name}
          className="absolute inset-0 w-full h-full object-cover opacity-85"
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-t from-stone-950 via-stone-950/40 to-transparent" />

        <div className="relative z-10 p-6 sm:p-10 text-white space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#A7D7C5]">
            <MapPin className="w-3.5 h-3.5" />
            <span>{destination.region}, {destination.state}</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{destination.category}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
            {destination.name}
          </h1>

          <p className="text-sm text-stone-200 line-clamp-2">
            {destination.shortDescription}
          </p>
        </div>
      </div>

      {/* Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Column (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Detailed Narrative */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
            <h2 className="font-display font-bold text-xl text-stone-900">
              Overview &amp; Ecosystem Context
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              {destination.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {destination.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs font-medium px-2.5 py-1 rounded-md bg-stone-100 text-stone-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Local Community Opportunities */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-amber-700" />
              <h3 className="font-display font-bold text-lg text-stone-900">
                Local Economic Opportunities
              </h3>
            </div>
            <p className="text-xs text-stone-600">
              Direct community benefits generated when visitors choose or divert to this location:
            </p>

            <ul className="space-y-2 pt-1">
              {destination.localOpportunities.map((opp, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{opp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommended Eco-Alternatives */}
          {destination.nearbyAlternatives && destination.nearbyAlternatives.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#2E7D5B]" />
                <h3 className="font-display font-bold text-lg text-stone-900">
                  Nearby Low-Crowd Alternatives
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {destination.nearbyAlternatives.map((alt) => (
                  <div
                    key={alt.destinationId}
                    className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-emerald-950">{alt.name}</span>
                      <span className="text-xs font-mono font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded">
                        {alt.similarityScore}% Experience Match
                      </span>
                    </div>
                    <p className="text-xs text-emerald-900 leading-relaxed">
                      {alt.whyRecommend}
                    </p>
                    <div className="flex items-center gap-4 text-[11px] font-mono text-emerald-800 pt-1">
                      <span>Distance: +{alt.distanceDeltaKm} km</span>
                      <span>·</span>
                      <span>Time Saved: {alt.timeSavedMinutes} min</span>
                      <span>·</span>
                      <span>CO₂ Saved: {Math.abs(alt.co2DeltaKg)} kg</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Dossier (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Real-time Crowd Status */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <h3 className="font-display font-bold text-base text-stone-900">
              Live Saturation Status
            </h3>
            <CrowdMeter
              score={destination.crowdScore}
              capacity={destination.capacity}
              currentVisitors={destination.currentVisitors}
              status={destination.crowdStatus}
            />

            <div className="pt-2 border-t border-stone-100 space-y-2 text-xs text-stone-600 font-mono">
              <div className="flex justify-between">
                <span>Maximum Capacity:</span>
                <span className="font-bold text-stone-900">{destination.capacity.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Current Inflow:</span>
                <span className="font-bold text-stone-900">{destination.currentVisitors.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Habitat Sensitivity:</span>
                <span className="font-bold text-stone-900">{destination.environmentalSensitivity} / 100</span>
              </div>
              <div className="flex justify-between">
                <span>Conservation Score:</span>
                <span className="font-bold text-emerald-800">{destination.ecoScore} / 100</span>
              </div>
            </div>
          </div>

          {/* Micro-Climate Signals */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-3 text-xs">
            <h3 className="font-display font-bold text-base text-stone-900">
              Micro-Climate Signals
            </h3>
            <div className="grid grid-cols-2 gap-2 text-stone-700">
              <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-100">
                <div className="text-[10px] text-stone-500 flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5" /> Temp
                </div>
                <div className="font-mono font-bold text-sm mt-0.5">{destination.weather.tempC}°C</div>
              </div>
              <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-100">
                <div className="text-[10px] text-stone-500 flex items-center gap-1">
                  <CloudRain className="w-3.5 h-3.5" /> Rain Chance
                </div>
                <div className="font-mono font-bold text-sm mt-0.5">{destination.weather.rainProbability}%</div>
              </div>
            </div>
            <div className="text-stone-600 pt-1 font-mono text-[11px]">
              Weather Suitability Index: <strong className="text-emerald-800">{destination.weather.suitabilityScore}/100</strong>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2 pt-2">
            <button
              onClick={() => onNavigateToSimulator(destination.id)}
              className="w-full py-3 text-xs font-bold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 text-rose-600" />
              Simulate Surge at This Spot
            </button>

            {isInCurrentTrip ? (
              <button
                onClick={onNavigateToItinerary}
                className="w-full py-3 text-xs font-bold text-white bg-emerald-800 hover:bg-emerald-900 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Already in Itinerary · View Stops
              </button>
            ) : (
              <button
                onClick={handleAddToTrip}
                className="w-full py-3 text-xs font-bold text-white bg-[#12372A] hover:bg-[#1f4e3c] rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4 text-[#A7D7C5]" />
                Add to Current Trip
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
