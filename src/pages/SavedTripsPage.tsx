import React from 'react';
import { Bookmark, Calendar, Compass, Trash2, ArrowRight, Leaf, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TripPlan } from '../types';

interface SavedTripsPageProps {
  onLoadTrip: (trip: TripPlan) => void;
  onNavigateToPlan: () => void;
}

export const SavedTripsPage: React.FC<SavedTripsPageProps> = ({
  onLoadTrip,
  onNavigateToPlan,
}) => {
  const { savedTrips, removeSavedTrip } = useApp();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <div className="text-xs font-mono text-[#2E7D5B] font-semibold uppercase tracking-wider">
            Browser Persistence
          </div>
          <h1 className="font-display text-3xl font-black text-[#12372A] mt-0.5">
            Saved Eco-Itineraries ({savedTrips.length})
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Persisted in your local browser storage. Open any itinerary to inspect or stress-test with simulated crowd spikes.
          </p>
        </div>

        <button
          onClick={onNavigateToPlan}
          className="self-start sm:self-center px-4 py-2 text-xs font-semibold text-white bg-[#12372A] hover:bg-[#1a4a39] rounded-xl transition-colors flex items-center gap-1.5"
        >
          <Compass className="w-3.5 h-3.5 text-[#A7D7C5]" />
          Plan New Circuit
        </button>
      </div>

      {savedTrips.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-xs space-y-4 my-8">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-stone-100 flex items-center justify-center text-stone-400">
            <Bookmark className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="font-display font-bold text-lg text-stone-900">
              No Saved Itineraries Yet
            </h3>
            <p className="text-xs text-stone-600 max-w-sm mx-auto">
              Plan a trip or visit the Itinerary screen, then click "Save Trip" to store your personalized circuit here.
            </p>
          </div>
          <button
            onClick={onNavigateToPlan}
            className="px-5 py-2.5 text-xs font-bold text-white bg-[#12372A] hover:bg-[#1a4a39] rounded-xl transition-colors inline-flex items-center gap-2"
          >
            Start Planning
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedTrips.map((trip) => (
            <div
              key={trip.id}
              className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-stone-500 font-mono">
                  <span>{trip.region}</span>
                  <span>{new Date(trip.createdAt).toLocaleDateString()}</span>
                </div>

                <h3 className="font-display font-bold text-lg text-stone-900 leading-snug">
                  {trip.title}
                </h3>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {trip.stops.slice(0, 4).map((s) => (
                    <span
                      key={s.id}
                      className="text-[11px] px-2 py-0.5 rounded bg-stone-100 text-stone-700 font-medium"
                    >
                      {s.destination.name}
                    </span>
                  ))}
                  {trip.stops.length > 4 && (
                    <span className="text-[11px] px-2 py-0.5 rounded bg-stone-100 text-stone-500">
                      +{trip.stops.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-stone-100 text-center text-xs">
                <div className="p-2 rounded-lg bg-stone-50">
                  <div className="text-[10px] text-stone-500 font-mono">DISTANCE</div>
                  <div className="font-mono font-bold text-stone-900 mt-0.5">{trip.totalDistanceKm} km</div>
                </div>

                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-900">
                  <div className="text-[10px] text-emerald-800 font-mono">ECO-SCORE</div>
                  <div className="font-mono font-bold mt-0.5">{trip.overallEcoScore}/100</div>
                </div>

                <div className="p-2 rounded-lg bg-stone-50">
                  <div className="text-[10px] text-stone-500 font-mono">EST. CO₂</div>
                  <div className="font-mono font-bold text-stone-900 mt-0.5">{trip.estimatedCO2Kg} kg</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                <button
                  onClick={() => removeSavedTrip(trip.id)}
                  className="p-2 text-stone-600 hover:text-rose-600 transition-colors rounded-lg hover:bg-rose-50"
                  title="Delete saved trip"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onLoadTrip(trip)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#12372A] hover:bg-[#1a4a39] rounded-xl transition-colors flex items-center gap-1.5"
                >
                  Load Itinerary
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
