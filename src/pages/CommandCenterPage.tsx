import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
  AreaChart, Area 
} from 'recharts';
import { 
  Activity, AlertTriangle, ShieldCheck, TrendingDown, Users, Leaf, ArrowRight, Zap, RefreshCw 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CrowdMeter } from '../components/CrowdMeter';

interface CommandCenterPageProps {
  onNavigateToSimulator: () => void;
  onNavigateToMap: () => void;
}

export const CommandCenterPage: React.FC<CommandCenterPageProps> = ({
  onNavigateToSimulator,
  onNavigateToMap,
}) => {
  const { destinations, impactStats, resetSimulation } = useApp();

  // Metrics
  const criticalCount = destinations.filter((d) => d.crowdStatus === 'critical').length;
  const highCount = destinations.filter((d) => d.crowdStatus === 'high').length;
  const lowCount = destinations.filter((d) => d.crowdStatus === 'low').length;

  // Before vs After Load Balancing Data for Recharts
  const redistributionData = [
    { name: 'Chitrakote Falls', before: 94, after: 58, capacity: 1500 },
    { name: 'Tamra Ghoomar', before: 24, after: 48, capacity: 600 },
    { name: 'Teerathgarh Falls', before: 88, after: 62, capacity: 1200 },
    { name: 'Kanger Dhara', before: 28, after: 44, capacity: 400 },
    { name: 'Kotumsar Cave', before: 92, after: 56, capacity: 350 },
    { name: 'Dandak Cave', before: 18, after: 42, capacity: 300 },
  ];

  // Simulated 24-hr hourly crowd trend across popular vs alternative
  const hourlyTrendData = [
    { hour: '06:00', popular: 18, alternative: 8, threshold: 80 },
    { hour: '08:00', popular: 42, alternative: 18, threshold: 80 },
    { hour: '10:00', popular: 78, alternative: 28, threshold: 80 },
    { hour: '12:00', popular: 94, alternative: 35, threshold: 80 },
    { hour: '14:00', popular: 91, alternative: 32, threshold: 80 },
    { hour: '16:00', popular: 85, alternative: 28, threshold: 80 },
    { hour: '18:00', popular: 65, alternative: 15, threshold: 80 },
    { hour: '20:00', popular: 25, alternative: 5, threshold: 80 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#2E7D5B] font-semibold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Tourism Load Command Center
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-black text-[#12372A] mt-0.5">
            Regional Crowd Distribution &amp; Environmental Telemetry
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={resetSimulation}
            className="px-3.5 py-2 text-xs font-semibold text-stone-700 bg-white hover:bg-stone-50 border border-stone-300 rounded-xl transition-colors flex items-center gap-1.5"
            title="Reset baseline simulation"
          >
            <RefreshCw className="w-3.5 h-3.5 text-stone-500" />
            Reset State
          </button>

          <button
            onClick={onNavigateToSimulator}
            className="px-4 py-2 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 text-rose-600" />
            Simulate Surge
          </button>
        </div>
      </div>

      {/* Top 5 Hero Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
          <div className="text-xs font-mono text-stone-500">Destinations Monitored</div>
          <div className="text-2xl font-bold font-mono text-stone-900 mt-1 tabular-nums">
            {destinations.length}
          </div>
          <div className="text-[11px] text-stone-600 mt-0.5">Bastar Eco-Corridor</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
          <div className="text-xs font-mono text-stone-500">Critical Alerts</div>
          <div className="text-2xl font-bold font-mono text-rose-600 mt-1 tabular-nums">
            {criticalCount}
          </div>
          <div className="text-[11px] text-rose-600 font-medium mt-0.5">
            {criticalCount > 0 ? 'Active Load Balancing' : 'Nominal'}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
          <div className="text-xs font-mono text-stone-500">Visitors Redistributed</div>
          <div className="text-2xl font-bold font-mono text-[#12372A] mt-1 tabular-nums">
            {impactStats.visitorsRedistributed.toLocaleString()}+
          </div>
          <div className="text-[11px] text-stone-600 mt-0.5">Diverted from hotspots</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
          <div className="text-xs font-mono text-stone-500">Estimated CO₂ Avoided</div>
          <div className="text-2xl font-bold font-mono text-emerald-800 mt-1 tabular-nums">
            {impactStats.co2AvoidedKg} kg
          </div>
          <div className="text-[11px] text-emerald-800 mt-0.5">Congestion &amp; idling cut</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs col-span-2 lg:col-span-1">
          <div className="text-xs font-mono text-stone-500">Local Economy Infusion</div>
          <div className="text-2xl font-bold font-mono text-[#2E7D5B] mt-1 tabular-nums">
            ₹{impactStats.localRevenueBoostInr.toLocaleString()}
          </div>
          <div className="text-[11px] text-stone-600 mt-0.5">Homestays &amp; Artisans</div>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 1: Before vs After Load Balancing (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display font-bold text-lg text-stone-900">
                Tourism Load Redistribution
              </h3>
              <p className="text-xs text-stone-600">
                Comparison of capacity utilization (%) before and after RouteSetu dynamic balancing
              </p>
            </div>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 self-start">
              Capacity Utilization %
            </span>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={redistributionData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 11, fill: '#64748b' }} 
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                  formatter={(value: any) => [`${value}% Capacity`, '']}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="before" name="Traditional (Unbalanced)" fill="#f87171" radius={[4, 4, 0, 0]} />
                <Bar dataKey="after" name="RouteSetu (Balanced)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="text-[11px] font-mono text-stone-600 bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex items-center justify-between">
            <span>Primary Hotspot Relief: -36%</span>
            <span>Alternative Gem Inflow: +24%</span>
            <span>Overcrowd Factor: Normalized</span>
          </div>
        </div>

        {/* Chart 2: 24-hr Hourly Trend Curve (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
          <div>
            <h3 className="font-display font-bold text-lg text-stone-900">
              Hourly Crowd Saturation Wave
            </h3>
            <p className="text-xs text-stone-600">
              Peak hours vs eco-alternative flow throughout the day
            </p>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="popGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="altGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area type="monotone" dataKey="popular" name="Chitrakote (Hotspot)" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#popGrad)" />
                <Area type="monotone" dataKey="alternative" name="Tamra Ghoomar (Eco)" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#altGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[11px] text-stone-600 flex items-center justify-between border-t border-stone-100 pt-2">
            <span className="font-mono text-rose-700">Peak Window: 12:00 – 15:30</span>
            <span className="font-mono text-emerald-700">Optimal Visit: 07:30 – 10:00</span>
          </div>
        </div>
      </div>

      {/* Real-Time Monitored Destinations Table */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="p-5 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display font-bold text-lg text-stone-900">
              Live Regional Destinations Roster
            </h3>
            <p className="text-xs text-stone-600">
              Real-time capacities, visitor estimates, and environmental sensitivity ratings
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-stone-500">Live Status:</span>
            <span className="text-xs px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 font-medium">
              {lowCount} Low
            </span>
            <span className="text-xs px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 font-medium">
              {destinations.filter(d => d.crowdStatus === 'moderate').length} Moderate
            </span>
            <span className="text-xs px-2.5 py-1 rounded-md bg-rose-50 text-rose-800 font-medium">
              {highCount + criticalCount} High/Crit
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-600 font-mono uppercase tracking-wider border-b border-stone-200">
              <tr>
                <th className="py-3 px-4">Destination</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Capacity</th>
                <th className="py-3 px-4 text-right">Current Visitors</th>
                <th className="py-3 px-4">Crowd Saturation</th>
                <th className="py-3 px-4 text-center">Eco Score</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {destinations.map((dest) => {
                const isCrit = dest.crowdStatus === 'critical';
                const isHigh = dest.crowdStatus === 'high';

                return (
                  <tr key={dest.id} className="hover:bg-stone-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-stone-900 text-sm">{dest.name}</div>
                      <div className="text-[11px] text-stone-600">{dest.region}</div>
                    </td>
                    <td className="py-3.5 px-4 capitalize font-mono text-stone-600">
                      {dest.category}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-stone-700">
                      {dest.capacity.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-stone-900">
                      {dest.currentVisitors.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 w-44">
                      <CrowdMeter
                        score={dest.crowdScore}
                        status={dest.crowdStatus}
                        showDetails={false}
                        size="sm"
                      />
                      <div className="text-[10px] font-mono mt-1 flex justify-between">
                        <span className={isCrit ? 'text-rose-600 font-bold' : isHigh ? 'text-amber-600 font-medium' : 'text-emerald-700 font-medium'}>
                          {dest.crowdStatus.toUpperCase()} ({dest.crowdScore}%)
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="font-mono text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                        {dest.ecoScore}/100
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {isCrit || isHigh ? (
                        <button
                          onClick={onNavigateToSimulator}
                          className="px-2.5 py-1 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-md transition-colors"
                        >
                          Divert
                        </button>
                      ) : (
                        <button
                          onClick={onNavigateToMap}
                          className="px-2.5 py-1 text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-md transition-colors"
                        >
                          Locate
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
