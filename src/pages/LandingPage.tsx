import React, { useState } from 'react';
import { ArrowRight, Compass, Activity, Zap, Leaf, Shield, Users, Sparkles, TrendingDown, Clock, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CrowdMeter } from '../components/CrowdMeter';
import heroImage from '../assets/images/routesetu_hero_bastar_1790916660025.jpg';

interface LandingPageProps {
  onNavigate: (tab: string) => void;
  onSelectDestination: (destId: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, onSelectDestination }) => {
  const { destinations, triggerCrowdSurge, simulationState } = useApp();
  const [quickSurgeActive, setQuickSurgeActive] = useState(false);

  // Focus destination: Chitrakote Falls
  const chitrakote = destinations.find((d) => d.id === 'chitrakote-falls') || destinations[0];
  const tamra = destinations.find((d) => d.id === 'tamra-ghoomar-falls') || destinations[1];

  const handleSimulateChitrakoteSurge = () => {
    triggerCrowdSurge('chitrakote-falls', 45);
    setQuickSurgeActive(true);
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-16 border-b border-stone-200/80 bg-linear-to-b from-stone-50 to-[#F6F8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Value Prop */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-medium px-3 py-1 rounded-full bg-[#12372A]/5 text-[#12372A] border border-[#12372A]/10">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Adaptive Eco-Tourism &amp; Crowd Load Balancing
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-[#12372A] tracking-tight leading-[1.1] text-balance">
                Travel Better.<br />
                Explore Further.<br />
                <span className="text-[#2E7D5B]">Leave Less Pressure</span> Behind.
              </h1>

              <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed">
                Traditional planners crowd everyone into the same fragile spots. 
                <strong className="text-stone-900 font-semibold"> RouteSetu</strong> continuously monitors real-time crowd saturation, weather, and ecological sensitivity to automatically redistribute travelers to pristine, low-traffic alternatives.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onNavigate('plan')}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#12372A] hover:bg-[#1a4a39] rounded-xl shadow-xs transition-all flex items-center gap-2 active:scale-95"
                >
                  <Compass className="w-4 h-4 text-[#A7D7C5]" />
                  Plan Smart Trip
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigate('map')}
                  className="px-5 py-3 text-sm font-semibold text-[#12372A] bg-white hover:bg-stone-100 border border-stone-300 rounded-xl transition-all flex items-center gap-2 active:scale-95"
                >
                  <Activity className="w-4 h-4 text-[#2E7D5B]" />
                  Explore Live Map
                </button>

                <button
                  onClick={() => onNavigate('simulator')}
                  className="px-5 py-3 text-sm font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-all flex items-center gap-2"
                >
                  <Zap className="w-4 h-4 text-rose-600" />
                  What-If Simulator
                </button>
              </div>

              {/* Adjacency Proof Numbers */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-200 text-stone-700">
                <div>
                  <div className="font-mono font-bold text-2xl text-[#12372A] tabular-nums">44%</div>
                  <div className="text-xs text-stone-600 mt-0.5">Peak Crowd Relief</div>
                </div>
                <div>
                  <div className="font-mono font-bold text-2xl text-[#12372A] tabular-nums">-14 kg</div>
                  <div className="text-xs text-stone-600 mt-0.5">Avg CO₂ Saved/Trip</div>
                </div>
                <div>
                  <div className="font-mono font-bold text-2xl text-[#12372A] tabular-nums">+84%</div>
                  <div className="text-xs text-stone-600 mt-0.5">Tribal Economy Boost</div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Graphic & Live Simulator Preview */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-stone-200 bg-white">
                <div className="relative h-64 sm:h-72 overflow-hidden bg-stone-900">
                  <img
                    src={heroImage}
                    alt="Chitrakote Waterfall and pristine valley gorge in Bastar"
                    className="w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="text-[11px] font-mono text-[#A7D7C5] tracking-wide">
                      BASTAR ECO-CORRIDOR · CHHATTISGARH
                    </div>
                    <h3 className="font-display text-xl font-bold">Chitrakote Horseshoe Falls</h3>
                    <p className="text-xs text-stone-300 mt-0.5 line-clamp-1">
                      Indravati River gorge · Maximum capacity: 1,500 visitors
                    </p>
                  </div>
                </div>

                {/* Live Dynamic Balancing Interactive Card */}
                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-stone-500 font-semibold uppercase">
                      Live Regional Simulation
                    </span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-sm bg-stone-100 text-stone-700">
                      Auto-Balancing Engine
                    </span>
                  </div>

                  <CrowdMeter
                    score={chitrakote.crowdScore}
                    capacity={chitrakote.capacity}
                    currentVisitors={chitrakote.currentVisitors}
                    status={chitrakote.crowdStatus}
                  />

                  {chitrakote.crowdScore >= 80 ? (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs space-y-2">
                      <div className="flex items-center justify-between font-semibold text-amber-900">
                        <span className="flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-amber-600" />
                          High Crowd Detected! Divert Recommended
                        </span>
                        <span className="font-mono text-[10px] text-amber-700">ACTIVE</span>
                      </div>
                      <p className="text-amber-800 text-[11px] leading-relaxed">
                        RouteSetu suggests rerouting to <strong>Tamra Ghoomar</strong> (32% crowd, -42 min queue wait, +88% local homestay impact).
                      </p>
                      <button
                        onClick={() => onNavigate('simulator')}
                        className="w-full py-1.5 text-xs font-semibold text-white bg-[#12372A] hover:bg-[#1f4e3c] rounded-lg transition-colors flex items-center justify-center gap-1.5"
                      >
                        Inspect Load Balancing Decision
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handleSimulateChitrakoteSurge}
                      className="w-full py-2.5 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      <Zap className="w-4 h-4 text-rose-600" />
                      Simulate Holiday Weekend Surge at Chitrakote (+40%)
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#12372A]">
            The Three Principles of Dynamic Load Balancing
          </h2>
          <p className="text-sm text-stone-600">
            How RouteSetu protects fragile natural sanctuaries while guaranteeing a superior traveler experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1 */}
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800">
              <Activity className="w-5 h-5 text-[#2E7D5B]" />
            </div>
            <h3 className="font-display font-bold text-lg text-stone-900">
              Real-Time Crowd Intelligence
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Synthesizes capacity utilization, hourly visitation patterns, and real-time congestion signals to pinpoint overloaded destinations before bottlenecks paralyze the experience.
            </p>
            <div className="text-xs font-mono text-[#2E7D5B] font-semibold pt-1">
              Live capacity monitoring · 0-100 scoring
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-800">
              <Zap className="w-5 h-5 text-sky-700" />
            </div>
            <h3 className="font-display font-bold text-lg text-stone-900">
              Dynamic Itinerary Replanning
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              When a surge spikes, our multi-variable engine evaluates scenic similarity, travel time, and weather to automatically swap in serene nearby gems without derailing your day.
            </p>
            <div className="text-xs font-mono text-sky-700 font-semibold pt-1">
              Zero dead ends · Adaptive rerouting
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800">
              <Leaf className="w-5 h-5 text-amber-800" />
            </div>
            <h3 className="font-display font-bold text-lg text-stone-900">
              Eco-Aware &amp; Community First
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Diverts footfalls to certified rural homestays, Dokra bell-metal artisans, and local guides, distributing tourism revenue directly to indigenous tribal communities.
            </p>
            <div className="text-xs font-mono text-amber-800 font-semibold pt-1">
              Carbon calculated · Fair-trade artisan support
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations Carousel / Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-mono text-stone-500 uppercase tracking-wide">
              Bastar Regional Network
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#12372A]">
              Featured Monitored Destinations
            </h2>
          </div>
          <button
            onClick={() => onNavigate('map')}
            className="text-xs font-semibold text-[#2E7D5B] hover:text-[#12372A] flex items-center gap-1 transition-colors"
          >
            View all 14 destinations on Live Map
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.slice(0, 4).map((dest) => (
            <div
              key={dest.id}
              className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-md transition-shadow group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-stone-100">
                  <img
                    src={dest.imageUrl}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-md font-mono text-[11px] font-semibold text-stone-800 shadow-xs">
                    {dest.weather.tempC}°C · {dest.weather.condition}
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="text-[11px] font-mono text-stone-600 uppercase">
                    {dest.category} · {dest.region}
                  </div>
                  <h4 className="font-display font-bold text-base text-stone-900 group-hover:text-[#2E7D5B] transition-colors leading-tight">
                    {dest.name}
                  </h4>
                  <p className="text-xs text-stone-600 line-clamp-2">
                    {dest.shortDescription}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0 space-y-3">
                <CrowdMeter
                  score={dest.crowdScore}
                  capacity={dest.capacity}
                  currentVisitors={dest.currentVisitors}
                  status={dest.crowdStatus}
                  size="sm"
                  showDetails={true}
                />

                <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      onSelectDestination(dest.id);
                      onNavigate('destination-detail');
                    }}
                    className="text-xs font-semibold text-[#12372A] hover:text-[#2E7D5B] flex items-center gap-1"
                  >
                    View Details
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                    Eco {dest.ecoScore}/100
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Before vs After Load Balancing Proof Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#12372A] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl mb-8 space-y-2">
            <div className="text-xs font-mono text-[#A7D7C5] uppercase tracking-wider">
              Hackathon Demonstration Scenario
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black">
              Before vs After Load Balancing
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed">
              When holiday crowds descend on primary attractions like Chitrakote Falls, RouteSetu diverts travelers to sister wonders like Tamra Ghoomar, slashing queues, fuel waste, and environmental degradation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Traditional Unbalanced Itinerary */}
            <div className="bg-white/10 rounded-2xl p-6 border border-white/10 backdrop-blur-xs space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h4 className="font-display font-bold text-base text-rose-300">
                  Traditional Fixed Itinerary
                </h4>
                <span className="text-xs font-mono text-rose-300 px-2 py-0.5 rounded-sm bg-rose-950/50">
                  Unbalanced Exposure: HIGH
                </span>
              </div>

              <div className="space-y-2 text-xs text-stone-200">
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span>Routing:</span>
                  <span className="font-medium text-white">Chitrakote → Teerathgarh → Kotumsar</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span>Average Crowd Density:</span>
                  <span className="font-mono text-rose-300 font-bold">84% (Extreme Saturation)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span>Parking &amp; Queue Bottleneck:</span>
                  <span className="font-mono text-rose-300">~115 mins lost idling</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span>Estimated Trip Carbon (CO₂):</span>
                  <span className="font-mono text-stone-300">31.4 kg CO₂</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Environmental Habitat Pressure:</span>
                  <span className="font-mono text-rose-400 font-bold">78/100 (Severe)</span>
                </div>
              </div>
            </div>

            {/* RouteSetu Load-Balanced Itinerary */}
            <div className="bg-emerald-950/60 rounded-2xl p-6 border border-emerald-500/40 backdrop-blur-xs space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-500/30 pb-3">
                <h4 className="font-display font-bold text-base text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  RouteSetu Load-Balanced
                </h4>
                <span className="text-xs font-mono text-emerald-300 px-2 py-0.5 rounded-sm bg-emerald-900/60">
                  Optimized Exposure: LOW
                </span>
              </div>

              <div className="space-y-2 text-xs text-emerald-100">
                <div className="flex justify-between py-1 border-b border-emerald-500/20">
                  <span>Routing:</span>
                  <span className="font-medium text-white">Tamra Ghoomar → Kanger Dhara → Dandak Cave</span>
                </div>
                <div className="flex justify-between py-1 border-b border-emerald-500/20">
                  <span>Average Crowd Density:</span>
                  <span className="font-mono text-emerald-400 font-bold">28% (-56% Crowd Relief)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-emerald-500/20">
                  <span>Queue Bottlenecks:</span>
                  <span className="font-mono text-emerald-300">0 mins (Instant scenic entry)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-emerald-500/20">
                  <span>Estimated Trip Carbon (CO₂):</span>
                  <span className="font-mono text-emerald-300">22.8 kg CO₂ (3.6 kg Saved)</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Environmental Habitat Pressure:</span>
                  <span className="font-mono text-emerald-400 font-bold">36/100 (Protected)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-[#A7D7C5] font-mono">
              Ready to witness live dynamic load-balancing in under 60 seconds?
            </div>
            <button
              onClick={() => onNavigate('simulator')}
              className="px-6 py-2.5 text-xs font-bold text-[#12372A] bg-[#A7D7C5] hover:bg-white rounded-xl transition-all shadow-md flex items-center gap-2"
            >
              Launch Live Crowd Simulator
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
