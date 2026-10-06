import React, { useEffect, useState, useRef } from 'react';
import { 
  Calendar, Clock, MapPin, Compass, Leaf, Share2, Bookmark, Check, 
  ArrowRight, Sparkles, CloudRain, Thermometer, ShieldAlert, AlertTriangle, 
  Printer, Download, Loader2, FileDown, Award, TrendingDown
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CrowdMeter } from '../components/CrowdMeter';
import { SmartDiversionCard } from '../components/SmartDiversionCard';
import { findBestAlternative } from '../services/crowdEngine';
import { EcoAchievementBadges } from '../components/EcoAchievementBadges';

interface ItineraryPageProps {
  onNavigateToSimulator: () => void;
  onNavigateToMap: () => void;
}

export const ItineraryPage: React.FC<ItineraryPageProps> = ({
  onNavigateToSimulator,
  onNavigateToMap,
}) => {
  const { currentTrip, destinations, optimizeCurrentTrip, applySingleDiversion, saveCurrentTrip } = useApp();
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [shareCopied, setShareCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [pdfSuccess, setPdfSuccess] = useState(false);
  const itineraryContainerRef = useRef<HTMLDivElement>(null);
  const feedbackTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => {
    feedbackTimersRef.current.forEach(clearTimeout);
  }, []);

  const scheduleFeedbackReset = (setter: (value: boolean) => void, delay: number) => {
    const timer = setTimeout(() => setter(false), delay);
    feedbackTimersRef.current.push(timer);
  };

  // Group stops by day
  const daysArray = Array.from({ length: currentTrip.durationDays }, (_, i) => i + 1);
  const currentDayStops = currentTrip.stops.filter((s) => s.dayNumber === selectedDay);

  const handleSave = () => {
    saveCurrentTrip();
    setSavedSuccess(true);
    scheduleFeedbackReset(setSavedSuccess, 2500);
  };

  const handleShare = () => {
    const summary = `🌿 RouteSetu Eco-Itinerary: ${currentTrip.title}\n📍 Region: ${currentTrip.region}\n🗓 Duration: ${currentTrip.durationDays} Days | Travelers: ${currentTrip.travelersCount}\n🚗 Distance: ${currentTrip.totalDistanceKm} km | CO₂: ${currentTrip.estimatedCO2Kg} kg\n🌱 Eco Score: ${currentTrip.overallEcoScore}/100 | Avg Crowd: ${currentTrip.averageCrowdScore}%\nStops: ${currentTrip.stops.map(s => s.destination.name).join(' → ')}`;
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary);
      setShareCopied(true);
      scheduleFeedbackReset(setShareCopied, 3000);
    }
  };

  const handleExportPDF = async () => {
    if (!itineraryContainerRef.current) return;
    setIsExportingPDF(true);

    try {
      const { exportElementToPDF } = await import('../utils/pdfExport');
      const safeTitle = currentTrip.title.replace(/[^a-zA-Z0-9_-]/g, '_');
      await exportElementToPDF(itineraryContainerRef.current, `RouteSetu_${safeTitle}.pdf`);
      setPdfSuccess(true);
      scheduleFeedbackReset(setPdfSuccess, 3000);
    } catch (err) {
      console.error('Failed to export PDF:', err);
    } finally {
      setIsExportingPDF(false);
    }
  };


  const hasHighCrowdStops = currentTrip.stops.some(
    (s) => s.destination.crowdScore >= 80 && !s.isAlternativeApplied
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Banner & Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-stone-500">
            <span>{currentTrip.region}</span>
            <span aria-hidden="true">·</span>
            <span>{currentTrip.durationDays} Days</span>
            <span aria-hidden="true">·</span>
            <span>{currentTrip.travelersCount} Travelers</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{currentTrip.pace} Pace</span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-black text-[#12372A]">
            {currentTrip.title}
          </h1>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {hasHighCrowdStops && (
            <button
              onClick={() => optimizeCurrentTrip()}
              className="px-3.5 py-2 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-rose-600" />
              Auto-Balance All Overloads
            </button>
          )}

          <button
            onClick={handleExportPDF}
            disabled={isExportingPDF}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-[#12372A] hover:bg-[#1a4a39] disabled:opacity-60 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            title="Download printable PDF itinerary"
          >
            {isExportingPDF ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#A7D7C5]" />
                Exporting PDF...
              </>
            ) : pdfSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                PDF Downloaded!
              </>
            ) : (
              <>
                <FileDown className="w-3.5 h-3.5 text-[#A7D7C5]" />
                Export as PDF
              </>
            )}
          </button>

          <button
            onClick={handleSave}
            className="px-3.5 py-2 text-xs font-semibold text-stone-700 bg-white hover:bg-stone-50 border border-stone-300 rounded-xl transition-colors flex items-center gap-1.5"
          >
            {savedSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Saved!
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5 text-stone-500" />
                Save Trip
              </>
            )}
          </button>

          <button
            onClick={handleShare}
            className="px-3.5 py-2 text-xs font-semibold text-stone-700 bg-white hover:bg-stone-50 border border-stone-300 rounded-xl transition-colors flex items-center gap-1.5"
          >
            {shareCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Copied to Clipboard!
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-stone-500" />
                Share
              </>
            )}
          </button>

          <button
            onClick={() => window.print()}
            className="p-2 text-stone-600 hover:text-stone-900 border border-stone-300 rounded-xl bg-white transition-colors"
            title="Print Itinerary"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Printable/Exportable Content Container */}
      <div ref={itineraryContainerRef} className="space-y-8 p-1 sm:p-2 rounded-2xl">
        {/* Printable PDF Header Brand Banner (Visible during PDF and print) */}
        <div className="flex items-center justify-between border-b border-stone-300 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-[#12372A] flex items-center justify-center text-[#A7D7C5]">
              <Leaf className="w-4 h-4" />
            </div>
            <span className="font-display font-black text-lg text-[#12372A]">RouteSetu</span>
            <span className="text-xs text-stone-500 font-mono">· Dynamic Eco-Tourism Planner</span>
          </div>
          <div className="text-[11px] font-mono text-stone-500">
            Generated {new Date().toLocaleDateString()} · Bastar Eco-Corridor
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <div className="text-xs text-stone-600 font-mono">Distance Circuit</div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-stone-900 mt-1 tabular-nums">
              {currentTrip.totalDistanceKm} km
            </div>
            <div className="text-[11px] text-stone-600 mt-0.5">Optimized routing</div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <div className="text-xs text-stone-600 font-mono">Estimated CO₂</div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-800 mt-1 tabular-nums">
              {currentTrip.estimatedCO2Kg} kg
            </div>
            <div className="text-[11px] text-emerald-800 mt-0.5">Queue emissions minimized</div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <div className="text-xs text-stone-600 font-mono">Circuit Eco-Score</div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-[#2E7D5B] mt-1 tabular-nums">
              {currentTrip.overallEcoScore} / 100
            </div>
            <div className="text-[11px] text-stone-600 mt-0.5">High conservation grade</div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <div className="text-xs text-stone-600 font-mono">Average Crowd Saturation</div>
            <div className={`text-xl sm:text-2xl font-bold font-mono mt-1 tabular-nums ${
              currentTrip.averageCrowdScore > 70 ? 'text-rose-700' : 'text-stone-900'
            }`}>
              {currentTrip.averageCrowdScore}%
            </div>
            <div className="text-[11px] text-stone-600 mt-0.5">
              {currentTrip.averageCrowdScore <= 40 ? 'Peaceful & Distributed' : 'Moderate Exposure'}
            </div>
          </div>
        </div>

        {/* Eco Achievement Rewards Quick Ribbon */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-linear-to-r from-emerald-50 via-teal-50/50 to-white border border-emerald-200/80 rounded-2xl shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#12372A] to-[#2E7D5B] text-[#A7D7C5] flex items-center justify-center shrink-0 shadow-xs">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#12372A] flex items-center gap-2">
                <span>Eco Achievement Rewards</span>
                <span className="font-mono text-[11px] font-semibold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-md">
                  Active Circuit Merit
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600 mt-0.5">
                <span className="font-medium text-emerald-900 flex items-center gap-1">
                  <Leaf className="w-3.5 h-3.5 text-emerald-600" /> Carbon Neutral Explorer
                </span>
                <span aria-hidden="true" className="text-stone-300">·</span>
                <span className="font-medium text-amber-900 flex items-center gap-1">
                  <TrendingDown className="w-3.5 h-3.5 text-amber-600" /> Crowd Balancer
                </span>
                <span aria-hidden="true" className="text-stone-300">·</span>
                <span className="font-medium text-teal-900 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-teal-600" /> Habitat Guardian
                </span>
              </div>
            </div>
          </div>

          <a
            href="#eco-badges"
            className="text-xs font-semibold text-[#12372A] hover:text-[#2E7D5B] self-start sm:self-center shrink-0 flex items-center gap-1 bg-white px-3 py-1.5 rounded-xl border border-stone-200 hover:border-emerald-300 transition-colors"
          >
            <span>View All Awards</span>
            <ArrowRight className="w-3 h-3 text-[#2E7D5B]" />
          </a>
        </div>

        {/* Day Selector Segmented Tabs */}
        <div className="flex items-center gap-2 border-b border-stone-200 pb-2 overflow-x-auto">
          {daysArray.map((day) => {
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#12372A] text-white shadow-xs'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                Day {day}
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'
                }`}>
                  {currentTrip.stops.filter((s) => s.dayNumber === day).length} stops
                </span>
              </button>
            );
          })}
        </div>

        {/* Stops Sequence for Selected Day */}
        <div className="space-y-6">
          {currentDayStops.map((stop, index) => {
            const dest = stop.destination;
            const isHighCrowd = dest.crowdScore >= 80 && !stop.isAlternativeApplied;
            const bestAlt = isHighCrowd ? findBestAlternative(dest, destinations, currentTrip.stops) : null;

            return (
              <div key={stop.id} className="space-y-4">
                {/* Destination Card */}
                <div className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                  stop.isAlternativeApplied
                    ? 'border-emerald-300 ring-1 ring-emerald-300 shadow-sm'
                    : isHighCrowd
                    ? 'border-amber-300 ring-1 ring-amber-300 shadow-sm'
                    : 'border-stone-200 shadow-xs'
                }`}>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                    {/* Photo thumbnail */}
                    <div className="md:col-span-4 relative h-48 md:h-auto overflow-hidden bg-stone-100">
                      <img
                        src={dest.imageUrl}
                        alt={dest.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-xs text-white px-2.5 py-1 rounded-md text-xs font-mono font-semibold">
                        Stop {index + 1} · {stop.startTime}–{stop.endTime}
                      </div>

                      {stop.isAlternativeApplied && (
                        <div className="absolute bottom-3 left-3 bg-emerald-800/90 backdrop-blur-xs text-emerald-100 px-2.5 py-0.5 rounded text-[11px] font-mono flex items-center gap-1 font-semibold">
                          <Sparkles className="w-3 h-3 text-emerald-300" />
                          Eco-Diversion Applied
                        </div>
                      )}
                    </div>

                    {/* Details Body */}
                    <div className="md:col-span-8 p-5 space-y-4 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <div className="text-xs font-mono text-stone-500 uppercase">
                            {dest.category} · {dest.region}
                          </div>
                          <div className="flex items-center gap-3 text-xs text-stone-600 font-mono">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-stone-400" />
                              {stop.durationMinutes} mins
                            </span>
                            <span className="flex items-center gap-1">
                              <Thermometer className="w-3.5 h-3.5 text-stone-400" />
                              {dest.weather.tempC}°C
                            </span>
                          </div>
                        </div>

                        <h3 className="font-display font-bold text-xl text-stone-900 leading-snug">
                          {dest.name}
                        </h3>

                        <p className="text-xs text-stone-600 mt-1 line-clamp-2">
                          {dest.description}
                        </p>

                        {/* Diverted Reason Banner */}
                        {stop.isAlternativeApplied && stop.originalDestination && (
                          <div className="mt-2 text-xs bg-emerald-50 border border-emerald-200 text-emerald-900 p-2.5 rounded-xl space-y-1">
                            <div className="font-semibold flex items-center gap-1.5">
                              <Check className="w-3.5 h-3.5 text-emerald-700" />
                              Dynamic Diversion Applied
                            </div>
                            <p className="text-[11px] text-emerald-800">
                              Swapped out overloaded <strong>{stop.originalDestination.name}</strong> ({stop.originalDestination.crowdScore}% crowd) in favor of this serene alternative. Saved ~{stop.timeSavedMinutes || 42} mins queue time and {stop.co2SavedKg || 3.8} kg CO₂.
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Crowd Meter & Stats */}
                      <div className="pt-3 border-t border-stone-100 space-y-2">
                        <CrowdMeter
                          score={dest.crowdScore}
                          capacity={dest.capacity}
                          currentVisitors={dest.currentVisitors}
                          status={dest.crowdStatus}
                          size="sm"
                        />

                        {/* Local Opportunity Chips */}
                        {dest.localOpportunities && dest.localOpportunities.length > 0 && (
                          <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] text-stone-600">
                            <span className="font-semibold text-stone-700">Local Benefit:</span>
                            {dest.localOpportunities.slice(0, 2).map((opp, idx) => (
                              <span key={idx} className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded">
                                ✓ {opp}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* If High Crowd and not yet diverted -> Show Smart Diversion Card */}
                {isHighCrowd && bestAlt && (
                  <div className="ml-0 sm:ml-8 pl-0 sm:pl-4 sm:border-l-2 sm:border-amber-300">
                    <SmartDiversionCard
                      originalDestination={dest}
                      alternativeDestination={bestAlt.alternative}
                      evaluation={bestAlt}
                      onApplyDiversion={() =>
                        applySingleDiversion(stop.id, bestAlt.alternative.id)
                      }
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Eco Achievement Badge System Section */}
        <div id="eco-badges" className="pt-4 border-t border-stone-200">
          <EcoAchievementBadges trip={currentTrip} />
        </div>
      </div>

      {/* Bottom Shortcuts */}
      <div className="bg-stone-100 rounded-2xl p-5 border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600">
        <div>
          Want to test how this circuit holds up under a sudden 40% surge at popular spots?
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onNavigateToMap}
            className="px-3.5 py-2 font-semibold text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 rounded-xl"
          >
            Inspect on Map
          </button>
          <button
            onClick={onNavigateToSimulator}
            className="px-4 py-2 font-semibold text-white bg-rose-700 hover:bg-rose-800 rounded-xl transition-colors flex items-center gap-1.5"
          >
            Launch Crowd Simulator
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
