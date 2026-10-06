import React, { useEffect, useRef, useState } from 'react';
import { Compass, Sparkles, Check, Calendar, Users, Sliders, Leaf, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface PlannerPageProps {
  onPlanGenerated: () => void;
}

export const PlannerPage: React.FC<PlannerPageProps> = ({ onPlanGenerated }) => {
  const { generateNewTrip } = useApp();

  const [origin, setOrigin] = useState('Jagdalpur Airport / Rail Hub');
  const [region] = useState('Bastar & Kanger Valley Eco-Corridor, CG');
  const [durationDays, setDurationDays] = useState<number>(3);
  const [startDate, setStartDate] = useState(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [travelersCount, setTravelersCount] = useState<number>(2);
  const [budget, setBudget] = useState<'budget' | 'moderate' | 'luxury'>('moderate');
  const [pace, setPace] = useState<'relaxed' | 'balanced' | 'packed'>('balanced');
  const [ecoPriority, setEcoPriority] = useState<number>(4);
  const [crowdTolerance, setCrowdTolerance] = useState<number>(2); // 1 = low tolerance (wants peace), 5 = high

  const availableInterests = [
    'Waterfalls',
    'Nature & Rivers',
    'Caves & Geology',
    'Tribal Culture',
    'Dokra Handicrafts',
    'Wildlife',
    'Rural Homestays',
    'Heritage & Temples',
    'Photography',
  ];

  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Waterfalls',
    'Nature & Rivers',
    'Caves & Geology',
    'Tribal Culture',
  ]);

  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const completionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (completionTimeoutRef.current) clearTimeout(completionTimeoutRef.current);
  }, []);

  const loadingStages = [
    'Analyzing regional destinations...',
    'Checking real-time crowd saturation & capacities...',
    'Evaluating scenic alternatives & detour times...',
    'Optimizing route sequence for minimum transit emissions...',
    'Finalizing dynamic load-balanced itinerary...',
  ];

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      if (selectedInterests.length > 1) {
        setSelectedInterests(selectedInterests.filter((i) => i !== interest));
      }
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleGenerate = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (completionTimeoutRef.current) clearTimeout(completionTimeoutRef.current);
    setIsGenerating(true);
    setLoadingStep(0);

    intervalRef.current = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < loadingStages.length - 1) {
          return prev + 1;
        } else {
          if (intervalRef.current) clearInterval(intervalRef.current);
          completionTimeoutRef.current = setTimeout(() => {
            generateNewTrip({
              durationDays,
              travelersCount,
              budget,
              interests: selectedInterests,
              pace,
              ecoPriority,
              crowdTolerance,
              origin,
              startDate,
            });
            setIsGenerating(false);
            onPlanGenerated();
          }, 400);
          return prev;
        }
      });
    }, 450);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Title */}
      <div className="space-y-2">
        <div className="text-xs font-mono text-[#2E7D5B] font-semibold uppercase tracking-wider">
          AI Crowd-Aware Engine
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-[#12372A]">
          Plan Your Smart Eco-Trip
        </h1>
        <p className="text-sm text-stone-600 leading-relaxed max-w-2xl">
          Enter your travel dates, group size, and sensitivities. RouteSetu synthesizes destination capacities, live simulated footfalls, and weather to draft a personalized, balanced itinerary.
        </p>
      </div>

      {isGenerating ? (
        <div className="bg-white rounded-3xl p-10 border border-stone-200 text-center space-y-6 shadow-md my-8 animate-in fade-in duration-300">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#2E7D5B] animate-pulse">
            <Sparkles className="w-8 h-8 text-[#2E7D5B]" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="font-display font-bold text-xl text-stone-900">
              Generating Crowd-Aware Circuit
            </h3>
            <p className="text-sm font-mono text-emerald-800 font-medium">
              {loadingStages[loadingStep]}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="max-w-xs mx-auto bg-stone-100 rounded-full h-2 overflow-hidden border border-stone-200">
            <div
              className="bg-[#2E7D5B] h-full transition-all duration-300 ease-out"
              style={{ width: `${((loadingStep + 1) / loadingStages.length) * 100}%` }}
            />
          </div>

          <div className="text-xs font-mono text-stone-600">
            Prototype Live Simulation · Balancing 14 Regional Destinations
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-8">
          {/* Step 1 & 2: Region & Origin */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-700">
                Starting Location / Origin
              </label>
              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-stone-50 border border-stone-300 rounded-xl focus:outline-hidden focus:border-[#2E7D5B] transition-colors"
                placeholder="e.g. Jagdalpur or Raipur"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-700">
                Eco-Tourism Region
              </label>
              <input
                type="text"
                value={region}
                readOnly
                className="w-full px-4 py-2.5 text-sm bg-stone-100 border border-stone-200 text-stone-700 rounded-xl font-medium cursor-not-allowed"
              />
            </div>
          </div>

          {/* Dates & Duration & Travelers */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-700">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-stone-50 border border-stone-300 rounded-xl focus:outline-hidden focus:border-[#2E7D5B]"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-700">
                Duration (Days)
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 5].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDurationDays(d)}
                    className={`flex-1 py-2.5 text-xs font-semibold rounded-xl border transition-colors ${
                      durationDays === d
                        ? 'bg-[#12372A] text-white border-[#12372A]'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {d} {d === 1 ? 'Day' : 'Days'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-700">
                Travelers Count
              </label>
              <input
                type="number"
                min={1}
                max={15}
                value={travelersCount}
                onChange={(e) => setTravelersCount(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-2.5 text-sm bg-stone-50 border border-stone-300 rounded-xl focus:outline-hidden focus:border-[#2E7D5B]"
              />
            </div>
          </div>

          {/* Interests Multi-Select */}
          <div className="space-y-2">
            <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-700">
              Interests &amp; Experience Desired
            </label>
            <div className="flex flex-wrap gap-2 pt-1">
              {availableInterests.map((interest) => {
                const isSelected = selectedInterests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#12372A] text-white shadow-xs'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#A7D7C5]" />}
                    {interest}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pace & Budget */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-700">
                Preferred Travel Pace
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['relaxed', 'balanced', 'packed'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPace(p)}
                    className={`py-2 text-xs capitalize font-medium rounded-xl border transition-colors ${
                      pace === p
                        ? 'bg-[#2E7D5B] text-white border-[#2E7D5B]'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-stone-600">
                {pace === 'relaxed'
                  ? '2 serene stops/day with deep immersion'
                  : pace === 'balanced'
                  ? '3 balanced stops/day with ample leisure'
                  : '4 fast-paced stops covering maximum territory'}
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-700">
                Travel Budget
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['budget', 'moderate', 'luxury'] as const).map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`py-2 text-xs capitalize font-medium rounded-xl border transition-colors ${
                      budget === b
                        ? 'bg-[#12372A] text-white border-[#12372A]'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-stone-600">
                Prioritizes verified rural tribal homestays &amp; local eco-guides.
              </p>
            </div>
          </div>

          {/* Sliders: Eco-Priority & Crowd Tolerance */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-stone-200">
            {/* Eco Priority */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-[#2E7D5B]" />
                  Eco-Priority Slider: {ecoPriority}/5
                </span>
                <span className="text-[11px] text-[#2E7D5B] font-medium">
                  {ecoPriority >= 4 ? 'Maximum Conservation' : 'Standard'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={ecoPriority}
                onChange={(e) => setEcoPriority(parseInt(e.target.value))}
                className="w-full accent-[#2E7D5B] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-stone-600">
                <span>1 (Standard)</span>
                <span>3 (Moderate)</span>
                <span>5 (Zero-Impact Focus)</span>
              </div>
            </div>

            {/* Crowd Tolerance */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-sky-700" />
                  Crowd Tolerance Slider: {crowdTolerance}/5
                </span>
                <span className="text-[11px] text-sky-800 font-medium">
                  {crowdTolerance <= 2 ? 'Prefers Quiet Hidden Gems' : 'Tolerates Crowds'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={crowdTolerance}
                onChange={(e) => setCrowdTolerance(parseInt(e.target.value))}
                className="w-full accent-sky-700 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-stone-600">
                <span>1 (Low Tolerance: Quiet)</span>
                <span>3 (Balanced)</span>
                <span>5 (High Tolerance)</span>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
            <div className="text-xs text-stone-600 font-mono hidden sm:block">
              Simulates live conditions across all 14 Bastar eco-zones
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="w-full sm:w-auto px-8 py-3.5 text-sm font-bold text-white bg-[#12372A] hover:bg-[#1a4a39] rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-[#A7D7C5]" />
              Generate Smart Itinerary
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
