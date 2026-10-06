import React, { useState } from 'react';
import { InteractiveMap } from '../components/InteractiveMap';
import { Destination } from '../types';
import { useApp } from '../context/AppContext';
import { CrowdMeter } from '../components/CrowdMeter';
import { Zap, Sparkles, MapPin, ExternalLink, CloudRain, Wind, Thermometer, ShieldAlert } from 'lucide-react';

interface LiveMapPageProps {
  onNavigateToDetail: (destId: string) => void;
  onNavigateToSimulator: () => void;
}

export const LiveMapPage: React.FC<LiveMapPageProps> = ({
  onNavigateToDetail,
  onNavigateToSimulator,
}) => {
  const { destinations, selectedDestinationId, setSelectedDestinationId, triggerCrowdSurge } = useApp();
  const [selectedDest, setSelectedDest] = useState<Destination>(() => {
    return destinations.find((d) => d.id === selectedDestinationId) || destinations[0];
  });

  const handleSelect = (dest: Destination) => {
    setSelectedDest(dest);
    setSelectedDestinationId(dest.id);
  };

  const handleSurge = (destId: string) => {
    triggerCrowdSurge(destId, 45);
    onNavigateToSimulator();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#2E7D5B] font-semibold uppercase tracking-wider">
            Spatial Intelligence
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-black text-[#12372A]">
            Bastar Regional Crowd Heatmap
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
            Real-time simulated density, environmental sensitivity ratings, and low-crowd alternative corridors.
          </p>
        </div>

        <button
          onClick={onNavigateToSimulator}
          className="self-start sm:self-center px-4 py-2 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors flex items-center gap-1.5"
        >
          <Zap className="w-3.5 h-3.5 text-rose-600" />
          Test Surge Simulator
        </button>
      </div>

      {/* Main Grid: Interactive Map + Inspector Side Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Map Container (8 cols) */}
        <div className="lg:col-span-8">
          <InteractiveMap
            destinations={destinations}
            selectedDestinationId={selectedDest.id}
            onSelectDestination={handleSelect}
            onSimulateSurge={handleSurge}
            height="620px"
          />
        </div>

        {/* Selected Destination Inspector (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-5">
          {/* Header image & title */}
          <div>
            <div className="relative h-44 rounded-xl overflow-hidden bg-stone-100 mb-3">
              <img
                src={selectedDest.imageUrl}
                alt={selectedDest.name}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 right-2 bg-black/75 backdrop-blur-xs text-white text-[11px] font-mono px-2 py-0.5 rounded">
                {selectedDest.weather.tempC}°C · {selectedDest.weather.condition}
              </div>
            </div>

            <div className="text-[11px] font-mono text-stone-500 uppercase">
              {selectedDest.category} · {selectedDest.region}
            </div>
            <h3 className="font-display font-bold text-xl text-stone-900 leading-tight mt-0.5">
              {selectedDest.name}
            </h3>
            <p className="text-xs text-stone-600 mt-2 line-clamp-3 leading-relaxed">
              {selectedDest.description}
            </p>
          </div>

          {/* Crowd Meter */}
          <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-100 space-y-2">
            <CrowdMeter
              score={selectedDest.crowdScore}
              capacity={selectedDest.capacity}
              currentVisitors={selectedDest.currentVisitors}
              status={selectedDest.crowdStatus}
            />
          </div>

          {/* Environmental & Operating Metrics */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-100">
              <div className="text-[10px] text-stone-500 font-mono">HABITAT SENSITIVITY</div>
              <div className="text-base font-bold font-mono text-stone-900 mt-0.5 tabular-nums">
                {selectedDest.environmentalSensitivity} / 100
              </div>
              <div className="text-[10px] text-stone-500">
                {selectedDest.environmentalSensitivity >= 80 ? 'Highly Fragile' : 'Resilient'}
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-100">
              <div className="text-[10px] text-stone-500 font-mono">ECO-FACILITY SCORE</div>
              <div className="text-base font-bold font-mono text-emerald-800 mt-0.5 tabular-nums">
                {selectedDest.ecoScore} / 100
              </div>
              <div className="text-[10px] text-stone-500">Conservation rating</div>
            </div>
          </div>

          {/* Optimal Visiting Hours & Average Duration */}
          <div className="text-xs text-stone-600 space-y-1 pt-1 border-t border-stone-100">
            <div className="flex justify-between">
              <span>Best Low-Crowd Hours:</span>
              <span className="font-mono font-medium text-stone-900">
                {selectedDest.bestStartHour} – {selectedDest.bestEndHour}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Average Visit Duration:</span>
              <span className="font-mono font-medium text-stone-900">
                {selectedDest.averageVisitMinutes} minutes
              </span>
            </div>
          </div>

          {/* Nearby Alternatives Preview */}
          {selectedDest.nearbyAlternatives && selectedDest.nearbyAlternatives.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <div className="text-xs font-mono font-semibold text-[#12372A] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#2E7D5B]" />
                Recommended Eco-Alternatives:
              </div>
              <div className="space-y-2">
                {selectedDest.nearbyAlternatives.map((alt) => (
                  <div
                    key={alt.destinationId}
                    className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-100 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between font-semibold text-emerald-900">
                      <span>{alt.name}</span>
                      <span className="font-mono text-[11px] text-emerald-700">
                        {alt.similarityScore}% match
                      </span>
                    </div>
                    <p className="text-[11px] text-emerald-800 leading-snug">
                      {alt.whyRecommend}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Inspector Action Buttons */}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => handleSurge(selectedDest.id)}
              className="w-full py-2 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-rose-600" />
              Simulate Tourist Surge (+45%)
            </button>

            <button
              onClick={() => onNavigateToDetail(selectedDest.id)}
              className="w-full py-2.5 text-xs font-semibold text-white bg-[#12372A] hover:bg-[#1a4a39] rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              Full Destination Dossier
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
