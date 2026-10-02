import React from 'react';
import { Leaf, Cpu, ShieldCheck, HeartHandshake, MapPin, Compass, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onNavigateToPlan: () => void;
  onNavigateToSimulator: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateToPlan,
  onNavigateToSimulator,
}) => {
  const steps = [
    {
      num: '01',
      title: 'Sense',
      desc: 'Monitors capacity thresholds, vehicle parking pressure, weather signals (Open-Meteo), and hourly ingress rates across 14 destination nodes.',
    },
    {
      num: '02',
      title: 'Analyze',
      desc: 'Calculates real-time crowd saturation (0–100) and identifies which nodes are in High or Critical overload risk.',
    },
    {
      num: '03',
      title: 'Predict',
      desc: 'Forecasts upcoming bottleneck durations, parking queues, and environmental degradation pressure on fragile riparian and cave biomes.',
    },
    {
      num: '04',
      title: 'Balance',
      desc: 'Executes the multi-variable Alternative Scoring formula to identify serene nearby sister destinations that preserve traveler experience.',
    },
    {
      num: '05',
      title: 'Optimize',
      desc: 'Dynamically updates travel sequence, recalculates transit times and carbon footprints, and channels economic benefit directly to tribal homestays.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Title */}
      <div className="space-y-3 border-b border-stone-200 pb-6">
        <div className="text-xs font-mono text-[#2E7D5B] font-semibold uppercase tracking-wider">
          Architecture &amp; Methodology
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-[#12372A]">
          How RouteSetu Works
        </h1>
        <p className="text-base text-stone-600 max-w-2xl leading-relaxed">
          Traditional travel platforms treat destinations as static pins on a map. RouteSetu models tourism as a dynamic flow problem—distributing demand so natural sanctuaries thrive and travelers enjoy uncrowded wonder.
        </p>
      </div>

      {/* 5-Step Pipeline */}
      <div className="space-y-6">
        <h2 className="font-display font-bold text-2xl text-stone-900">
          The 5-Phase Dynamic Balancing Pipeline
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs space-y-2 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-xs font-bold text-[#2E7D5B]">{s.num}</div>
                <h3 className="font-display font-bold text-lg text-stone-900 mt-1">{s.title}</h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mathematical Formula Section */}
      <div className="bg-[#12372A] text-white rounded-3xl p-8 sm:p-10 shadow-lg space-y-6">
        <div className="space-y-2">
          <div className="text-xs font-mono text-[#A7D7C5] uppercase tracking-wider">
            Engine Mathematics
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-black">
            The Alternative Scoring Algorithm
          </h2>
          <p className="text-sm text-stone-300 leading-relaxed max-w-2xl">
            When a destination crosses capacity saturation, the engine ranks every potential alternative destination in the regional knowledge graph using the following composite objective function:
          </p>
        </div>

        {/* Formula Code / Math Box */}
        <div className="p-5 bg-black/40 rounded-2xl border border-white/10 font-mono text-xs sm:text-sm text-[#A7D7C5] overflow-x-auto leading-relaxed">
          <span className="text-white font-bold">Alternative Score (0–100) =</span>
          <br />
          &nbsp;&nbsp;+ 0.30 &times; Experience Match (Category &amp; Landscape Similarity)
          <br />
          &nbsp;&nbsp;+ 0.25 &times; Crowd Availability (100 - Current Crowd Score)
          <br />
          &nbsp;&nbsp;+ 0.15 &times; Distance Proximity Factor (Haversine Decay)
          <br />
          &nbsp;&nbsp;+ 0.10 &times; Micro-Climate Suitability (Rain &amp; Comfort Index)
          <br />
          &nbsp;&nbsp;+ 0.10 &times; Environmental Pressure Relief (Fragility Delta)
          <br />
          &nbsp;&nbsp;+ 0.10 &times; Local Economic Opportunity (Homestays &amp; Artisans)
          <br />
          &nbsp;&nbsp;- Travel Time &amp; Cost Penalty
        </div>

        <p className="text-xs text-stone-300">
          Scores are normalized between 0 and 100. Recommendations are only issued if the alternative score achieves &ge;75 and provides at least a 30% reduction in crowd saturation.
        </p>
      </div>

      {/* Bastar Case Study & Simulation Disclosure */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[#2E7D5B] font-semibold">
            <MapPin className="w-4 h-4" /> Focus Region
          </div>
          <h3 className="font-display font-bold text-xl text-stone-900">
            Why Bastar &amp; Chitrakote?
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            The Bastar region in southern Chhattisgarh contains some of India's most extraordinary geological wonders—the horseshoe Chitrakote falls, Kotumsar subterranean stalactite caves, and 4,000-year-old Dokra bell-metal artisan lineages. However, severe overcrowding on long weekends strains fragile river banks, creates traffic jams, and bypasses local tribal hamlets just 15 km away.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-700 font-semibold">
            <ShieldCheck className="w-4 h-4" /> Transparency Disclosure
          </div>
          <h3 className="font-display font-bold text-xl text-stone-900">
            Prototype Live Simulation
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            This prototype operates on an integrated live simulation dataset reflecting genuine geographic coordinates, real-time weather feeds via Open-Meteo, and field-calibrated capacity models. In a commercial deployment, live visitor telemetry feeds directly from entry turnstiles, municipal parking cameras, and local tourism checkposts.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="pt-4 flex items-center justify-between border-t border-stone-200">
        <span className="text-xs font-mono text-stone-500">
          RouteSetu · Hackathon Edition
        </span>

        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateToSimulator}
            className="px-4 py-2 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors"
          >
            Launch Surge Simulator
          </button>
          <button
            onClick={onNavigateToPlan}
            className="px-5 py-2 text-xs font-bold text-white bg-[#12372A] hover:bg-[#1a4a39] rounded-xl transition-colors flex items-center gap-1.5"
          >
            Plan a Trip Now
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
