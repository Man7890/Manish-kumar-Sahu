import React from 'react';
import { CrowdStatus } from '../types';

interface CrowdMeterProps {
  score: number;
  capacity?: number;
  currentVisitors?: number;
  status?: CrowdStatus;
  showDetails?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const CrowdMeter: React.FC<CrowdMeterProps> = ({
  score,
  capacity,
  currentVisitors,
  status,
  showDetails = true,
  size = 'md',
}) => {
  const clampedScore = Math.max(0, Math.min(100, Math.round(score)));

  const getStatusColor = (val: number) => {
    if (val < 35) return { bg: 'bg-emerald-500', text: 'text-emerald-700', label: 'Low' };
    if (val < 70) return { bg: 'bg-amber-500', text: 'text-amber-700', label: 'Moderate' };
    if (val < 85) return { bg: 'bg-orange-500', text: 'text-orange-700', label: 'High' };
    return { bg: 'bg-rose-600', text: 'text-rose-700', label: 'Critical' };
  };

  const statusMeta = getStatusColor(clampedScore);
  const statusLabel = status ? status.toUpperCase() : statusMeta.label.toUpperCase();

  const heightClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3.5',
  };

  return (
    <div className="w-full space-y-1.5">
      {showDetails && (
        <div className="flex items-center justify-between text-xs text-stone-600">
          <div className="flex items-center gap-2">
            <span className="font-medium text-stone-800">Crowd Level</span>
            <span aria-hidden="true" className="text-stone-300">·</span>
            <span className={`font-mono font-semibold ${statusMeta.text}`}>
              {statusLabel} ({clampedScore}%)
            </span>
          </div>
          {capacity && currentVisitors !== undefined && (
            <span className="font-mono text-stone-500 text-[11px] tabular-nums">
              {currentVisitors.toLocaleString()} / {capacity.toLocaleString()} visitors
            </span>
          )}
        </div>
      )}

      {/* Progress Track */}
      <div className={`w-full bg-stone-200/80 rounded-full overflow-hidden ${heightClasses[size]}`}>
        <div
          className={`${statusMeta.bg} h-full rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${clampedScore}%` }}
        />
      </div>

      {showDetails && (
        <div className="flex justify-between text-[10px] font-mono text-stone-600">
          <span>0 (Empty)</span>
          <span>50 (Nominal)</span>
          <span>100 (Max Capacity)</span>
        </div>
      )}
    </div>
  );
};
