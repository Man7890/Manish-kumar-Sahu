import React from 'react';
import { AlertCircle, CheckCircle2, Info, X, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NotificationBannerProps {
  onNavigateToSimulator?: () => void;
  onNavigateToItinerary?: () => void;
}

export const NotificationBanner: React.FC<NotificationBannerProps> = ({
  onNavigateToSimulator,
  onNavigateToItinerary,
}) => {
  const { activeNotification, dismissNotification, optimizeCurrentTrip } = useApp();

  if (!activeNotification) return null;

  const isSurge = activeNotification.type === 'surge';
  const isBalanced = activeNotification.type === 'balanced';

  return (
    <div
      className={`border-b transition-all duration-300 py-3 px-4 sm:px-6 relative z-40 ${
        isSurge
          ? 'bg-amber-500 text-stone-950 border-amber-600'
          : isBalanced
          ? 'bg-emerald-700 text-white border-emerald-800'
          : 'bg-[#12372A] text-white border-[#1a4a39]'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5">
            {isSurge ? (
              <AlertCircle className="w-5 h-5 text-stone-950 shrink-0" />
            ) : isBalanced ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-200 shrink-0" />
            ) : (
              <Info className="w-5 h-5 text-[#A7D7C5] shrink-0" />
            )}
          </div>
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider opacity-90">
              {activeNotification.title} · {activeNotification.timestamp}
            </div>
            <p className="text-xs sm:text-sm font-medium leading-snug mt-0.5">
              {activeNotification.message}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          {isSurge && onNavigateToSimulator && (
            <button
              onClick={onNavigateToSimulator}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-stone-950 text-white hover:bg-stone-800 transition-colors inline-flex items-center gap-1.5"
            >
              Surge Dashboard
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {isSurge && (
            <button
              onClick={() => optimizeCurrentTrip()}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/90 text-stone-900 hover:bg-white transition-colors"
            >
              Auto-Balance Trip
            </button>
          )}

          {isBalanced && onNavigateToItinerary && (
            <button
              onClick={onNavigateToItinerary}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white text-emerald-900 hover:bg-emerald-50 transition-colors inline-flex items-center gap-1.5"
            >
              View Updated Itinerary
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={dismissNotification}
            className="p-1 rounded-md hover:bg-black/10 transition-colors ml-1"
            aria-label="Dismiss banner"
          >
            <X className="w-4 h-4 opacity-80" />
          </button>
        </div>
      </div>
    </div>
  );
};
