import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
  PieChart, Pie, Cell 
} from 'recharts';
import { Leaf, Users, ShieldCheck, HeartHandshake, TrendingDown, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ImpactPageProps {
  onNavigateToPlan: () => void;
  onNavigateToSimulator: () => void;
}

export const ImpactPage: React.FC<ImpactPageProps> = ({ onNavigateToPlan, onNavigateToSimulator }) => {
  const { impactStats, currentTrip } = useApp();

  const economicDistributionData = [
    { category: 'Tribal Homestays', share: 42, color: '#10b981' },
    { category: 'Dokra & Bell-Metal Artisans', share: 26, color: '#059669' },
    { category: 'Community Eco-Guides', share: 18, color: '#34d399' },
    { category: 'Forest Cooperative Produce', share: 14, color: '#6ee7b7' },
  ];

  const co2ComparisonData = [
    { name: 'Vehicle Idling Queues', traditional: 14.8, routesetu: 3.2 },
    { name: 'Transit Routing', traditional: 16.6, routesetu: 19.6 },
    { name: 'Site Maintenance Footprint', traditional: 8.4, routesetu: 4.1 },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header */}
      <div className="space-y-2 border-b border-stone-200 pb-5">
        <div className="text-xs font-mono text-[#2E7D5B] font-semibold uppercase tracking-wider">
          Sustainability Telemetry
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-[#12372A]">
          Regional Impact &amp; Sustainability Ledger
        </h1>
        <p className="text-sm text-stone-600 max-w-2xl leading-relaxed">
          Measuring the cumulative benefits of dynamic tourist redistribution across ecological habitats, carbon conservation, and indigenous tribal livelihood security.
        </p>
      </div>

      {/* 3 Metric Pillar Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pillar 1: Tourism Distribution */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-800">
              <Users className="w-5 h-5 text-sky-700" />
            </div>
            <div>
              <div className="text-xs font-mono text-stone-500 uppercase">Tourism Metric</div>
              <h3 className="font-display font-bold text-lg text-stone-900">Footfall Distribution</h3>
            </div>
          </div>

          <div className="p-4 bg-sky-50/60 rounded-2xl border border-sky-100 space-y-2">
            <div className="text-3xl font-bold font-mono text-sky-950 tabular-nums">
              {impactStats.visitorsRedistributed}+
            </div>
            <div className="text-xs text-sky-900 font-medium">
              Visitors successfully diverted from oversaturated hotspots
            </div>
          </div>

          <div className="space-y-2 text-xs text-stone-600">
            <div className="flex justify-between py-1 border-b border-stone-100">
              <span>Peak Crowd Reduction:</span>
              <span className="font-mono font-bold text-sky-800">44% Average</span>
            </div>
            <div className="flex justify-between py-1 border-b border-stone-100">
              <span>Parking Congestion Cut:</span>
              <span className="font-mono font-bold text-sky-800">~55 mins/visitor</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Visitor Satisfaction Index:</span>
              <span className="font-mono font-bold text-sky-800">96% Positive</span>
            </div>
          </div>
        </div>

        {/* Pillar 2: Environmental Impact */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-[#2E7D5B]">
              <Leaf className="w-5 h-5 text-[#2E7D5B]" />
            </div>
            <div>
              <div className="text-xs font-mono text-stone-500 uppercase">Climate Metric</div>
              <h3 className="font-display font-bold text-lg text-stone-900">CO₂ &amp; Conservation</h3>
            </div>
          </div>

          <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100 space-y-2">
            <div className="text-3xl font-bold font-mono text-emerald-950 tabular-nums">
              {impactStats.co2AvoidedKg} kg
            </div>
            <div className="text-xs text-emerald-900 font-medium">
              Carbon emissions eliminated through queue avoidance
            </div>
          </div>

          <div className="space-y-2 text-xs text-stone-600">
            <div className="flex justify-between py-1 border-b border-stone-100">
              <span>Fragile Caves Protected:</span>
              <span className="font-mono font-bold text-emerald-800">3 Subterranean Sites</span>
            </div>
            <div className="flex justify-between py-1 border-b border-stone-100">
              <span>Riparian Buffer Relieved:</span>
              <span className="font-mono font-bold text-emerald-800">12 km Riverbanks</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Micro-Habitat Noise Cut:</span>
              <span className="font-mono font-bold text-emerald-800">-18 dB Decibels</span>
            </div>
          </div>
        </div>

        {/* Pillar 3: Community & Tribal Economy */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-800">
              <HeartHandshake className="w-5 h-5 text-amber-800" />
            </div>
            <div>
              <div className="text-xs font-mono text-stone-500 uppercase">Community Metric</div>
              <h3 className="font-display font-bold text-lg text-stone-900">Indigenous Economy</h3>
            </div>
          </div>

          <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-100 space-y-2">
            <div className="text-3xl font-bold font-mono text-amber-950 tabular-nums">
              ₹{impactStats.localRevenueBoostInr.toLocaleString()}
            </div>
            <div className="text-xs text-amber-900 font-medium">
              Direct economic opportunity channeled to local families
            </div>
          </div>

          <div className="space-y-2 text-xs text-stone-600">
            <div className="flex justify-between py-1 border-b border-stone-100">
              <span>Certified Homestays Supported:</span>
              <span className="font-mono font-bold text-amber-800">18 Rural Families</span>
            </div>
            <div className="flex justify-between py-1 border-b border-stone-100">
              <span>Dokra Artisans Benefited:</span>
              <span className="font-mono font-bold text-amber-800">24 Master Craftsmen</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Local Youth Guide Hours:</span>
              <span className="font-mono font-bold text-amber-800">140+ Paid Hours</span>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Charts: CO2 Breakdown & Economic Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Carbon Breakdown Bar Chart */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
          <div>
            <h3 className="font-display font-bold text-lg text-stone-900">
              Carbon Emissions Comparison (kg CO₂)
            </h3>
            <p className="text-xs text-stone-600">
              Traditional bottlenecked travel vs RouteSetu load-balanced itinerary
            </p>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={co2ComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                  formatter={(val: any) => [`${val} kg CO₂`, '']}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="traditional" name="Traditional (Unbalanced)" fill="#f87171" radius={[4, 4, 0, 0]} />
                <Bar dataKey="routesetu" name="RouteSetu (Balanced)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Local Economic Share */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
          <div>
            <h3 className="font-display font-bold text-lg text-stone-900">
              Direct Economic Infusion Share
            </h3>
            <p className="text-xs text-stone-600">
              Where redirected tourism spend lands in the Bastar community
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {economicDistributionData.map((item) => (
              <div key={item.category} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-stone-700">{item.category}</span>
                  <span className="font-mono font-bold text-stone-900">{item.share}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.share}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-stone-50 rounded-xl border border-stone-100 text-[11px] text-stone-600 leading-relaxed mt-2">
            Unlike commercial bus operators who keep spending confined to commercial gates, RouteSetu routes footfall directly to grassroots tribal self-help groups.
          </div>
        </div>
      </div>
    </div>
  );
};
