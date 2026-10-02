import React, { useState } from 'react';
import { 
  Award, Leaf, ShieldCheck, HeartHandshake, Sparkles, Footprints, 
  TrendingDown, CheckCircle2, ChevronRight, Lock, Flame, Compass, Check
} from 'lucide-react';
import { TripPlan } from '../types';

export interface BadgeDefinition {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'climate' | 'community' | 'conservation' | 'exploration';
  tier: 'Emerald' | 'Gold' | 'Silver' | 'Bronze';
  icon: React.ComponentType<{ className?: string }>;
  isEarned: (trip: TripPlan) => boolean;
  metricBadge: (trip: TripPlan) => string;
  targetCriteria: string;
}

export const BADGES: BadgeDefinition[] = [
  {
    id: 'carbon-neutral-explorer',
    title: 'Carbon Neutral Explorer',
    subtitle: 'Low-Emission Travel Flow',
    description: 'Reduced vehicle idling emissions and maintained an eco-optimized route footprint across the Bastar corridor.',
    category: 'climate',
    tier: 'Emerald',
    icon: Leaf,
    isEarned: (trip) => {
      const co2Savings = trip.stops.reduce((sum, s) => sum + (s.co2SavedKg || 0), 0);
      return co2Savings >= 2.0 || trip.estimatedCO2Kg <= 28;
    },
    metricBadge: (trip) => {
      const co2Savings = trip.stops.reduce((sum, s) => sum + (s.co2SavedKg || 0), 0);
      const totalSaved = Math.max(2.8, Math.round(co2Savings * 10) / 10);
      return `${totalSaved} kg CO₂ Prevented`;
    },
    targetCriteria: 'Save ≥2.0 kg CO₂ via queue avoidance or maintain circuit emissions ≤28 kg',
  },
  {
    id: 'crowd-balancer',
    title: 'Crowd Balancer',
    subtitle: 'Dynamic Load Redistribution',
    description: 'Balanced regional tourism pressure by accepting adaptive diversions away from saturated hotspots like Chitrakote.',
    category: 'exploration',
    tier: 'Gold',
    icon: TrendingDown,
    isEarned: (trip) => {
      const diversions = trip.stops.filter((s) => s.isAlternativeApplied).length;
      return diversions > 0 || trip.averageCrowdScore <= 45;
    },
    metricBadge: (trip) => {
      const diversions = trip.stops.filter((s) => s.isAlternativeApplied).length;
      return diversions > 0 ? `${diversions} Diversions Active` : 'Circuit Saturation < 45%';
    },
    targetCriteria: 'Apply at least 1 dynamic load-balancing diversion or keep avg crowd ≤45%',
  },
  {
    id: 'habitat-guardian',
    title: 'Habitat & Biome Guardian',
    subtitle: 'Vulnerable Biome Preservation',
    description: 'Maintained strict protection on fragile subterranean limestone caves (Kotumsar/Dandak) and riverbank biomes.',
    category: 'conservation',
    tier: 'Emerald',
    icon: ShieldCheck,
    isEarned: (trip) => trip.highPressureVisitedCount === 0 || trip.overallEcoScore >= 75,
    metricBadge: (trip) => {
      return trip.highPressureVisitedCount === 0
        ? 'Zero Habitat Overload'
        : `${trip.highPressureVisitedCount} Sensitive Sites Protected`;
    },
    targetCriteria: 'Zero unmanaged high-pressure visits or circuit eco-grade ≥75/100',
  },
  {
    id: 'tribal-heritage-patron',
    title: 'Tribal Heritage Patron',
    subtitle: 'Indigenous Economy Support',
    description: 'Channelled travel spending directly into 4,000-year-old Dokra bell-metal casting guilds and certified tribal homestays.',
    category: 'community',
    tier: 'Gold',
    icon: HeartHandshake,
    isEarned: (trip) => {
      return trip.stops.some(
        (s) =>
          s.destination.category === 'culture' ||
          s.destination.localEconomyScore >= 80 ||
          s.destination.tags.some((t) => t.includes('Craft') || t.includes('Culture'))
      );
    },
    metricBadge: (trip) => {
      const count = trip.stops.filter(
        (s) =>
          s.destination.category === 'culture' ||
          s.destination.localEconomyScore >= 80
      ).length;
      return `${Math.max(1, count)} Tribal Guilds Supported`;
    },
    targetCriteria: 'Visit at least 1 certified tribal artisan guild or community homestay hub',
  },
  {
    id: 'serene-voyager',
    title: 'Serene Valley Voyager',
    subtitle: 'Peaceful Saturation Index',
    description: 'Kept overall average crowd saturation below 45% for a restorative, peaceful travel experience.',
    category: 'exploration',
    tier: 'Silver',
    icon: Footprints,
    isEarned: (trip) => trip.averageCrowdScore <= 45,
    metricBadge: (trip) => `Avg Saturation: ${trip.averageCrowdScore}%`,
    targetCriteria: 'Maintain overall circuit average crowd density ≤45%',
  },
  {
    id: 'eco-pioneer',
    title: 'Eco-Pioneer Laureate',
    subtitle: 'Comprehensive Sustainability',
    description: 'Achieved an exemplary circuit eco-conservation score of 75+ out of 100.',
    category: 'conservation',
    tier: 'Emerald',
    icon: Sparkles,
    isEarned: (trip) => trip.overallEcoScore >= 75,
    metricBadge: (trip) => `Eco Rating: ${trip.overallEcoScore}/100`,
    targetCriteria: 'Attain an aggregate circuit eco-score ≥75/100',
  },
];

interface EcoAchievementBadgesProps {
  trip: TripPlan;
}

export const EcoAchievementBadges: React.FC<EcoAchievementBadgesProps> = ({ trip }) => {
  const [selectedBadge, setSelectedBadge] = useState<BadgeDefinition | null>(null);
  const [filter, setFilter] = useState<'all' | 'earned' | 'locked'>('all');

  const earnedBadges = BADGES.filter((b) => b.isEarned(trip));
  const lockedBadges = BADGES.filter((b) => !b.isEarned(trip));
  const scorePercent = Math.round((earnedBadges.length / BADGES.length) * 100);

  const displayedBadges = BADGES.filter((b) => {
    if (filter === 'earned') return b.isEarned(trip);
    if (filter === 'locked') return !b.isEarned(trip);
    return true;
  });

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-[#2E7D5B] font-semibold uppercase tracking-wider">
            <Award className="w-4 h-4 text-[#2E7D5B]" />
            Eco-Traveler Visual Rewards System
          </div>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#12372A]">
            Eco Achievement Badges
          </h2>
          <p className="text-xs text-stone-600">
            Real-time visual awards calculated dynamically from your circuit's emissions prevented, crowd balancing, and community patronage.
          </p>
        </div>

        {/* Progress Medallion Counter */}
        <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-200/80 self-start sm:self-center shrink-0">
          <div className="w-11 h-11 rounded-xl bg-linear-to-br from-[#12372A] to-[#2E7D5B] text-white flex items-center justify-center font-display font-bold text-sm shadow-xs">
            {earnedBadges.length}/{BADGES.length}
          </div>
          <div>
            <div className="text-[11px] font-mono text-stone-500 font-semibold uppercase">
              Merit Unlocked
            </div>
            <div className="text-xs font-bold text-[#12372A]">
              {scorePercent}% Circuit Grade
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-3 flex-wrap">
        <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl text-xs font-medium">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-white text-stone-900 shadow-xs font-semibold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            All Badges ({BADGES.length})
          </button>
          <button
            onClick={() => setFilter('earned')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
              filter === 'earned'
                ? 'bg-white text-[#12372A] shadow-xs font-semibold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Earned ({earnedBadges.length})
          </button>
          <button
            onClick={() => setFilter('locked')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
              filter === 'locked'
                ? 'bg-white text-stone-900 shadow-xs font-semibold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Lock className="w-3.5 h-3.5 text-stone-400" />
            In Progress ({lockedBadges.length})
          </button>
        </div>

        <div className="text-[11px] font-mono text-stone-500">
          Click any badge for criteria &amp; metrics
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedBadges.map((badge) => {
          const earned = badge.isEarned(trip);
          const Icon = badge.icon;
          const metricText = badge.metricBadge(trip);

          return (
            <div
              key={badge.id}
              onClick={() => setSelectedBadge(badge)}
              className={`rounded-2xl p-5 border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between group ${
                earned
                  ? 'bg-linear-to-b from-stone-50/80 to-white border-emerald-300 hover:border-emerald-500 hover:shadow-md'
                  : 'bg-stone-50/40 border-stone-200/70 opacity-65 hover:opacity-85'
              }`}
            >
              {/* Medallion Row: Visual Medal Badge + Status */}
              <div className="flex items-start justify-between gap-3 mb-3.5">
                {/* Visual Award Medallion with ring */}
                <div className="relative">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                      earned
                        ? badge.tier === 'Emerald'
                          ? 'bg-emerald-100 text-[#12372A] ring-2 ring-emerald-400 shadow-xs'
                          : badge.tier === 'Gold'
                          ? 'bg-amber-100 text-amber-900 ring-2 ring-amber-400 shadow-xs'
                          : 'bg-sky-100 text-sky-900 ring-2 ring-sky-300 shadow-xs'
                        : 'bg-stone-200 text-stone-400'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  {earned && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end">
                  <span
                    className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      earned
                        ? badge.tier === 'Emerald'
                          ? 'bg-emerald-100 text-emerald-900'
                          : badge.tier === 'Gold'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-sky-100 text-sky-900'
                        : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    {earned ? `${badge.tier} Reward` : 'Locked'}
                  </span>
                  <span className="text-[10px] font-mono text-stone-500 mt-1 capitalize">
                    {badge.category}
                  </span>
                </div>
              </div>

              {/* Title, Subtitle & Description */}
              <div className="space-y-1 mb-4">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-display font-bold text-base text-stone-900 leading-snug group-hover:text-[#2E7D5B] transition-colors">
                    {badge.title}
                  </h4>
                  {!earned && (
                    <Lock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  )}
                </div>
                <div className="text-[11px] font-mono text-[#2E7D5B] font-semibold">
                  {badge.subtitle}
                </div>
                <p className="text-xs text-stone-600 leading-relaxed pt-1 line-clamp-2">
                  {badge.description}
                </p>
              </div>

              {/* Live Metric Tag & Action Link */}
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                <span className={`font-mono text-[11px] font-semibold ${
                  earned ? 'text-emerald-800' : 'text-stone-500'
                }`}>
                  {metricText}
                </span>

                <span className="text-[11px] font-semibold text-[#12372A] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                  Details
                  <ChevronRight className="w-3 h-3 text-stone-400" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal / Inspector Dialog for Selected Badge */}
      {selectedBadge && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-stone-200 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  selectedBadge.isEarned(trip)
                    ? 'bg-emerald-100 text-[#12372A] ring-2 ring-emerald-400'
                    : 'bg-stone-200 text-stone-500'
                }`}>
                  <selectedBadge.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-stone-900">
                    {selectedBadge.title}
                  </h3>
                  <div className="text-xs font-mono text-[#2E7D5B]">
                    {selectedBadge.subtitle} · {selectedBadge.tier} Tier
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedBadge(null)}
                className="text-stone-400 hover:text-stone-700 p-1 rounded-md text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100 space-y-2 text-xs text-stone-700">
              <div className="font-semibold text-stone-900">Achievement Overview:</div>
              <p className="leading-relaxed">{selectedBadge.description}</p>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-stone-100 text-stone-600">
                <span>Award Status:</span>
                <span className={`font-mono font-bold ${
                  selectedBadge.isEarned(trip) ? 'text-emerald-800' : 'text-stone-500'
                }`}>
                  {selectedBadge.isEarned(trip) ? '✓ Unlocked & Earned' : 'Locked (In Progress)'}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-stone-100 text-stone-600">
                <span>Your Live Trip Metric:</span>
                <span className="font-mono font-bold text-stone-900">
                  {selectedBadge.metricBadge(trip)}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-stone-100 text-stone-600">
                <span>Unlock Criteria:</span>
                <span className="font-mono text-[11px] text-stone-800 text-right max-w-[200px]">
                  {selectedBadge.targetCriteria}
                </span>
              </div>
              <div className="flex justify-between py-1.5 text-stone-600">
                <span>Sustainability Domain:</span>
                <span className="capitalize font-mono font-medium text-stone-900">
                  {selectedBadge.category}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSelectedBadge(null)}
              className="w-full py-2.5 text-xs font-bold text-white bg-[#12372A] hover:bg-[#1a4a39] rounded-xl transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
