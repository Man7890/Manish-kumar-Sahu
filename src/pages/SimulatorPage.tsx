import React, { useState } from 'react';
import { 
  Zap, AlertTriangle, ArrowRight, Sparkles, CheckCircle2, RotateCcw, 
  Leaf, Clock, TrendingDown, Users, ShieldAlert, ArrowDown 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CrowdMeter } from '../components/CrowdMeter';
import { findBestAlternative } from '../services/crowdEngine';

interface SimulatorPageProps {
  onNavigateToItinerary: () => void;
  onNavigateToCommandCenter: () => void;
}

export const SimulatorPage: React.FC<SimulatorPageProps> = ({
  onNavigateToItinerary,
  onNavigateToCommandCenter,
}) => {
  const { 
    destinations, 
    triggerCrowdSurge, 
    resetSimulation, 
    optimizeCurrentTrip, 
    simulationState 
  } = useApp();

  const [selectedDestId, setSelectedDestId] = useState<string>(
    simulationState.activeSurgeDestinationId || 'chitrakote-falls'
  );
  const [surgeSlider, setSurgeSlider] = useState<number>(40);
  const [isSimulatingAnimation, setIsSimulatingAnimation] = useState(false);
  const [hasSurged, setHasSurged] = useState(simulationState.isSimulating);
  const [diversionApplied, setDiversionApplied] = useState(false);

  const selectedDestination = destinations.find((d) => d.id === selectedDestId) || destinations[0];
  const bestAlternativeEval = findBestAlternative(selectedDestination, destinations);

  const handleTrigger = (magnitude: number = surgeSlider) => {
    setIsSimulatingAnimation(true);
    setDiversionApplied(false);

    setTimeout(() => {
      triggerCrowdSurge(selectedDestId, magnitude);
      setIsSimulatingAnimation(false);
      setHasSurged(true);
    }, 600);
  };

  const handlePreset = (val: number) => {
    setSurgeSlider(val);
    handleTrigger(val);
  };

  const handleApplyDiversion = () => {
    optimizeCurrentTrip(selectedDestId);
    setDiversionApplied(true);
  };

  const handleReset = () => {
    resetSimulation();
    setHasSurged(false);
    setDiversionApplied(false);
    setSurgeSlider(40);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-2 border-b border-stone-200 pb-5">
        <div className="flex items-center gap-2 text-xs font-mono text-rose-700 font-semibold uppercase tracking-wider">
          <Zap className="w-4 h-4 text-rose-600 animate-pulse" />
          Interactive Hackathon Live Demonstration
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-[#12372A]">
          What-If Crowd Surge Simulator
        </h1>
        <p className="text-sm text-stone-600 max-w-2xl leading-relaxed">
          Simulate an unexpected tourist influx or holiday rush at any major destination. Observe how the Dynamic Load-Balancing Engine instantaneously re-evaluates scenic alternatives, re-routes visitors, and protects the ecosystem.
        </p>
      </div>

      {/* Simulator Control Dashboard */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
          {/* Destination Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-700">
              Select Destination to Stress-Test
            </label>
            <select
              value={selectedDestId}
              onChange={(e) => {
                setSelectedDestId(e.target.value);
                setHasSurged(false);
                setDiversionApplied(false);
              }}
              className="w-full px-4 py-2.5 text-sm bg-stone-50 border border-stone-300 rounded-xl focus:outline-hidden focus:border-[#2E7D5B] font-medium"
            >
              {destinations.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.crowdScore}% current crowd · {d.category})
                </option>
              ))}
            </select>
          </div>

          {/* Current Status Box */}
          <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 text-xs flex items-center justify-between">
            <div>
              <div className="text-stone-500 font-mono text-[11px]">BASELINE OCCUPANCY</div>
              <div className="font-semibold text-stone-900 mt-0.5">
                {selectedDestination.currentVisitors.toLocaleString()} / {selectedDestination.capacity.toLocaleString()} visitors
              </div>
            </div>
            <span className={`font-mono font-bold text-xs px-2.5 py-1 rounded-md ${
              selectedDestination.crowdScore > 80 
                ? 'bg-rose-100 text-rose-800' 
                : selectedDestination.crowdScore > 40 
                ? 'bg-amber-100 text-amber-800' 
                : 'bg-emerald-100 text-emerald-800'
            }`}>
              {selectedDestination.crowdScore}% ({selectedDestination.crowdStatus.toUpperCase()})
            </span>
          </div>
        </div>

        {/* Surge Magnitude Slider */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-semibold uppercase tracking-wider text-stone-700">
              Crowd Surge Delta: +{surgeSlider}%
            </span>
            <span className="text-stone-500 font-mono text-[11px]">
              Simulating +{Math.round((surgeSlider / 100) * selectedDestination.capacity)} additional visitors
            </span>
          </div>

          <input
            type="range"
            min={10}
            max={80}
            step={5}
            value={surgeSlider}
            onChange={(e) => setSurgeSlider(parseInt(e.target.value))}
            className="w-full accent-rose-600 cursor-pointer"
          />

          {/* Presets */}
          <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-stone-500">Quick Presets:</span>
              {[
                { label: '+15% Rush', val: 15 },
                { label: '+30% Weekend', val: 30 },
                { label: '+50% Holiday', val: 50 },
                { label: 'Critical Overload', val: 75 },
              ].map((p) => (
                <button
                  key={p.val}
                  type="button"
                  onClick={() => handlePreset(p.val)}
                  className="px-2.5 py-1 text-xs font-mono font-semibold rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <button
              onClick={handleReset}
              className="text-xs font-semibold text-stone-600 hover:text-stone-900 flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All
            </button>
          </div>
        </div>

        {/* Big Trigger Button */}
        <div className="pt-2">
          <button
            onClick={() => handleTrigger()}
            disabled={isSimulatingAnimation}
            className="w-full py-3.5 text-sm font-bold text-white bg-linear-to-r from-rose-700 to-rose-800 hover:from-rose-800 hover:to-rose-900 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
          >
            <Zap className={`w-4 h-4 ${isSimulatingAnimation ? 'animate-spin' : ''}`} />
            {isSimulatingAnimation
              ? 'Evaluating Multi-Variable Load Balancing Formula...'
              : `Simulate Crowd Surge at ${selectedDestination.name}`}
          </button>
        </div>
      </div>

      {/* Surge Triggered Result Display */}
      {hasSurged && bestAlternativeEval && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
          {/* Overload Alert Banner */}
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-100 flex items-center justify-center text-rose-700 shrink-0">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-rose-950">
                  Critical Crowd Surge Detected · Load Balancing Activated
                </h3>
                <p className="text-xs text-rose-900">
                  <strong>{selectedDestination.name}</strong> reached {selectedDestination.crowdScore}% capacity. RouteSetu dynamically routed incoming flow to <strong>{bestAlternativeEval.alternative.name}</strong>.
                </p>
              </div>
            </div>

            <span className="font-mono text-xs px-2.5 py-1 rounded bg-rose-200/80 text-rose-950 font-bold self-start sm:self-center">
              CRITICAL OVERLOAD
            </span>
          </div>

          {/* Visual Transformation: Before vs After Transformation Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Original Overloaded */}
            <div className="bg-white rounded-2xl border-2 border-rose-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <div>
                  <div className="text-[11px] font-mono text-rose-700 font-bold uppercase">
                    Original Destination (Saturated)
                  </div>
                  <h4 className="font-display font-bold text-lg text-stone-900 mt-0.5">
                    {selectedDestination.name}
                  </h4>
                </div>
                <span className="text-xs font-mono font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded">
                  {selectedDestination.crowdScore}% Crowd
                </span>
              </div>

              <CrowdMeter
                score={selectedDestination.crowdScore}
                capacity={selectedDestination.capacity}
                currentVisitors={selectedDestination.currentVisitors}
                status="critical"
              />

              <div className="space-y-2 text-xs text-stone-600 pt-2">
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span>Entrance &amp; Parking Wait:</span>
                  <span className="font-mono font-semibold text-rose-700">~65–80 mins idling</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span>Ecological Footprint:</span>
                  <span className="font-mono text-rose-700">High Stress ({selectedDestination.environmentalSensitivity}/100)</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Experience Quality:</span>
                  <span className="font-mono text-rose-700">Degraded (Extreme Crowding)</span>
                </div>
              </div>
            </div>

            {/* Right: RouteSetu Recommended Eco-Alternative */}
            <div className="bg-white rounded-2xl border-2 border-emerald-400 p-6 shadow-sm space-y-4 ring-2 ring-emerald-400/20">
              <div className="flex items-center justify-between pb-3 border-b border-emerald-100">
                <div>
                  <div className="text-[11px] font-mono text-[#2E7D5B] font-bold uppercase flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#2E7D5B]" />
                    Optimized Eco-Alternative
                  </div>
                  <h4 className="font-display font-bold text-lg text-[#12372A] mt-0.5">
                    {bestAlternativeEval.alternative.name}
                  </h4>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded">
                  {bestAlternativeEval.alternative.crowdScore}% Crowd (LOW)
                </span>
              </div>

              <CrowdMeter
                score={bestAlternativeEval.alternative.crowdScore}
                capacity={bestAlternativeEval.alternative.capacity}
                currentVisitors={bestAlternativeEval.alternative.currentVisitors}
                status={bestAlternativeEval.alternative.crowdStatus}
              />

              <div className="space-y-2 text-xs text-stone-600 pt-2">
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span>Experience Match:</span>
                  <span className="font-mono font-semibold text-emerald-700">
                    {bestAlternativeEval.experienceMatchPercent}% Scenic Similarity
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span>Crowd Density Relieved:</span>
                  <span className="font-mono font-semibold text-emerald-700">
                    -{bestAlternativeEval.crowdReductionPercent}% Less Congestion
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Local Community Benefit:</span>
                  <span className="font-mono text-emerald-700 font-semibold">
                    {bestAlternativeEval.localEconomicScore}/100 Direct Tribal Support
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Quantitative Impact Proof Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
              <div className="text-xs text-emerald-800 font-mono">Time Saved</div>
              <div className="text-2xl font-bold font-mono text-emerald-950 mt-1 tabular-nums">
                {bestAlternativeEval.timeSavedMinutes} min
              </div>
              <div className="text-[11px] text-emerald-700 mt-0.5">Queue avoidance</div>
            </div>

            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-center">
              <div className="text-xs text-sky-800 font-mono">Detour Distance</div>
              <div className="text-2xl font-bold font-mono text-sky-950 mt-1 tabular-nums">
                +{bestAlternativeEval.distanceDeltaKm} km
              </div>
              <div className="text-[11px] text-sky-700 mt-0.5">Scenic forest transit</div>
            </div>

            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-center">
              <div className="text-xs text-teal-800 font-mono">CO₂ Prevented</div>
              <div className="text-2xl font-bold font-mono text-teal-950 mt-1 tabular-nums">
                {bestAlternativeEval.co2SavedKg} kg
              </div>
              <div className="text-[11px] text-teal-700 mt-0.5">Reduced gridlock idling</div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
              <div className="text-xs text-amber-800 font-mono">Habitat Relieved</div>
              <div className="text-2xl font-bold font-mono text-amber-950 mt-1 tabular-nums">
                {bestAlternativeEval.environmentalPressureReliefPercent}%
              </div>
              <div className="text-[11px] text-amber-700 mt-0.5">Riparian ecosystem</div>
            </div>
          </div>

          {/* Apply Diversion Action Button */}
          <div className="p-5 bg-[#12372A] text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
            <div className="space-y-0.5">
              <div className="font-display font-bold text-base">
                Apply this dynamic load balancing solution
              </div>
              <p className="text-xs text-stone-300">
                Instantly swap {selectedDestination.name} with {bestAlternativeEval.alternative.name} in your active itinerary.
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              {diversionApplied ? (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200 bg-emerald-900/60 px-4 py-2.5 rounded-xl border border-emerald-500/40">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Diversion Live in Itinerary
                </div>
              ) : (
                <button
                  onClick={handleApplyDiversion}
                  className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-[#12372A] bg-[#A7D7C5] hover:bg-white rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  Apply Diversion
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                onClick={onNavigateToItinerary}
                className="px-4 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-colors whitespace-nowrap"
              >
                View Itinerary
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
