import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Leaf, Clock, Sparkles } from 'lucide-react';
import { Destination } from '../types';
import { LoadBalancingEvaluation } from '../services/crowdEngine';

interface SmartDiversionCardProps {
  originalDestination: Destination;
  alternativeDestination: Destination;
  evaluation?: LoadBalancingEvaluation | null;
  onApplyDiversion?: () => void;
  isApplied?: boolean;
}

export const SmartDiversionCard: React.FC<SmartDiversionCardProps> = ({
  originalDestination,
  alternativeDestination,
  evaluation,
  onApplyDiversion,
  isApplied = false,
}) => {
  const [showExplanation, setShowExplanation] = useState(false);

  const crowdDifference = originalDestination.crowdScore - alternativeDestination.crowdScore;
  const timeSaved = evaluation?.timeSavedMinutes || 42;
  const co2Saved = evaluation?.co2SavedKg || 3.8;
  const similarity = evaluation?.experienceMatchPercent || 88;

  return (
    <div className="border border-amber-300 bg-amber-50/70 rounded-2xl p-5 shadow-xs transition-all relative overflow-hidden">
      {/* Top Banner */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-800">
            <AlertTriangle className="w-4 h-4 text-amber-700" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 font-mono">
              Dynamic Load-Balancing Active
            </h4>
            <p className="text-xs text-amber-800/80">
              Surge detected at {originalDestination.name} ({originalDestination.crowdScore}% capacity)
            </p>
          </div>
        </div>

        <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-amber-200/60 text-amber-900">
          Prototype Live Simulation
        </span>
      </div>

      {/* Destination Swap Comparison Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-white/90 rounded-xl border border-amber-200/70 mb-4">
        {/* Original Destination */}
        <div className="space-y-1">
          <div className="text-[11px] font-mono text-stone-600">Current Overcrowded Stop</div>
          <div className="font-semibold text-stone-900 text-sm">{originalDestination.name}</div>
          <div className="flex items-center gap-2 text-xs text-rose-700 font-medium">
            <span className="w-2 h-2 rounded-full bg-rose-600" />
            Crowd: {originalDestination.crowdScore}% ({originalDestination.crowdStatus.toUpperCase()})
          </div>
        </div>

        {/* Recommended Alternative */}
        <div className="space-y-1 border-t sm:border-t-0 sm:border-l sm:pl-3 border-stone-200 pt-2 sm:pt-0">
          <div className="text-[11px] font-mono text-[#2E7D5B] flex items-center gap-1 font-semibold">
            <Sparkles className="w-3 h-3 text-[#2E7D5B]" />
            RouteSetu Eco-Alternative
          </div>
          <div className="font-semibold text-[#12372A] text-sm">{alternativeDestination.name}</div>
          <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            Crowd: {alternativeDestination.crowdScore}% (LOW · -{crowdDifference}%)
          </div>
        </div>
      </div>

      {/* Key Metric Indicators */}
      <div className="grid grid-cols-3 gap-2 mb-4 text-center">
        <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-100">
          <div className="text-[11px] text-emerald-800 font-medium">Experience Match</div>
          <div className="text-base font-bold font-mono text-emerald-900 tabular-nums">
            {similarity}%
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-sky-50 border border-sky-100">
          <div className="text-[11px] text-sky-800 font-medium flex items-center justify-center gap-1">
            <Clock className="w-3 h-3" /> Time Saved
          </div>
          <div className="text-base font-bold font-mono text-sky-900 tabular-nums">
            {timeSaved} min
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-teal-50 border border-teal-100">
          <div className="text-[11px] text-teal-800 font-medium flex items-center justify-center gap-1">
            <Leaf className="w-3 h-3" /> CO₂ Prevented
          </div>
          <div className="text-base font-bold font-mono text-teal-900 tabular-nums">
            -{co2Saved} kg
          </div>
        </div>
      </div>

      {/* Why This Recommendation Explanation */}
      <div className="mb-4">
        <button
          type="button"
          onClick={() => setShowExplanation(!showExplanation)}
          className="text-xs font-semibold text-[#12372A] hover:text-[#2E7D5B] flex items-center gap-1 transition-colors"
        >
          {showExplanation ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          Why RouteSetu recommends {alternativeDestination.name}
        </button>

        {showExplanation && (
          <ul className="mt-2 text-xs text-stone-700 space-y-1.5 pl-4 list-disc border-l-2 border-[#2E7D5B]/30 py-1 bg-white/60 rounded-r-lg">
            {evaluation?.whyExplanation ? (
              evaluation.whyExplanation.map((exp, idx) => (
                <li key={idx} className="leading-relaxed">
                  {exp}
                </li>
              ))
            ) : (
              <>
                <li>88% scenic and geological similarity with peaceful forest ravine</li>
                <li>{crowdDifference}% lower tourist density and zero parking bottleneck</li>
                <li>+18 km scenic detour with clean mountain air</li>
                <li>Boosts local tribal homestay cooperatives and Dokra artisans</li>
              </>
            )}
          </ul>
        )}
      </div>

      {/* Action Button */}
      {onApplyDiversion && (
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-amber-200">
          {isApplied ? (
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              Diversion Applied to Current Trip
            </div>
          ) : (
            <button
              onClick={onApplyDiversion}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#12372A] hover:bg-[#1e4d3a] rounded-lg shadow-xs transition-colors"
            >
              Apply Diversion to Itinerary
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
