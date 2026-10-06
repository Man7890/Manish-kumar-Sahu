import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { Destination, CrowdStatus } from '../types';
import { CrowdMeter } from './CrowdMeter';
import { Zap, ExternalLink, CloudRain, Wind, Thermometer, ShieldAlert } from 'lucide-react';

interface InteractiveMapProps {
  destinations: Destination[];
  selectedDestinationId?: string | null;
  onSelectDestination?: (destination: Destination) => void;
  onSimulateSurge?: (destinationId: string) => void;
  height?: string;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  destinations,
  selectedDestinationId,
  onSelectDestination,
  onSimulateSurge,
  height = '540px',
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [id: string]: L.Marker }>({});
  const [filter, setFilter] = useState<'all' | CrowdStatus>('all');
  const [activeDest, setActiveDest] = useState<Destination | null>(null);

  // Filtered list
  const filteredDestinations = useMemo(
    () => destinations.filter((d) => filter === 'all' || d.crowdStatus === filter),
    [destinations, filter]
  );

  // Create custom DivIcon for a destination based on crowd status
  const createMarkerIcon = (dest: Destination, isSelected: boolean) => {
    const isCritical = dest.crowdStatus === 'critical';
    const isHigh = dest.crowdStatus === 'high';
    const isModerate = dest.crowdStatus === 'moderate';
    
    // Status colors
    let colorBg = '#10b981'; // emerald/low
    let colorBorder = '#047857';

    if (isCritical) {
      colorBg = '#dc2626'; // crimson
      colorBorder = '#991b1b';
    } else if (isHigh) {
      colorBg = '#f97316'; // orange
      colorBorder = '#c2410c';
    } else if (isModerate) {
      colorBg = '#f59e0b'; // amber
      colorBorder = '#b45309';
    }

    const size = isSelected ? 38 : 30;
    const pulseRing = isCritical
      ? `<div style="position:absolute; inset:-8px; border-radius:9999px; background:${colorBg}; opacity:0.3; animation:pulse-ring 2s infinite;"></div>`
      : '';

    const html = `
      <div style="position:relative; width:${size}px; height:${size}px; display:flex; align-items:center; justify-content:center; cursor:pointer;">
        ${pulseRing}
        <div style="
          width:${size}px; 
          height:${size}px; 
          border-radius:9999px; 
          background:${colorBg}; 
          border:3px solid #ffffff; 
          box-shadow:0 4px 12px rgba(0,0,0,0.25); 
          display:flex; 
          align-items:center; 
          justify-content:center; 
          color:#ffffff; 
          font-weight:700; 
          font-family:JetBrains Mono, monospace;
          font-size:${isSelected ? '11px' : '9px'};
        ">
          ${dest.crowdScore}%
        </div>
      </div>
    `;

    return L.divIcon({
      html,
      className: 'custom-leaflet-marker',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
    });
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Bastar Center coordinates
    const map = L.map(mapContainerRef.current, {
      center: [19.12, 81.78],
      zoom: 10,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Markers when destinations or filter changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove existing markers
    Object.values(markersRef.current).forEach((marker) => marker.remove());
    markersRef.current = {};

    filteredDestinations.forEach((dest) => {
      const isSelected = selectedDestinationId === dest.id;
      const icon = createMarkerIcon(dest, isSelected);

      const marker = L.marker([dest.latitude, dest.longitude], { icon }).addTo(map);

      marker.on('click', () => {
        setActiveDest(dest);
        if (onSelectDestination) {
          onSelectDestination(dest);
        }
      });

      markersRef.current[dest.id] = marker;
    });
  }, [filteredDestinations, selectedDestinationId]);

  // Center on selected destination
  useEffect(() => {
    if (!selectedDestinationId || !mapInstanceRef.current) return;
    const dest = destinations.find((d) => d.id === selectedDestinationId);
    if (dest) {
      mapInstanceRef.current.setView([dest.latitude, dest.longitude], 12, { animate: true });
      setActiveDest(dest);
    }
  }, [selectedDestinationId, destinations]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-stone-200/90 shadow-sm bg-white">
      {/* Top Filter Bar Controls */}
      <div className="absolute top-3 left-3 z-[1000] bg-white/90 backdrop-blur-md p-1.5 rounded-xl border border-stone-200/80 shadow-xs flex items-center gap-1 text-xs">
        <span className="text-[11px] font-mono text-stone-600 px-2 font-semibold">Filter Crowd:</span>
        {(['all', 'low', 'moderate', 'high', 'critical'] as const).map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setFilter(lvl)}
            className={`px-2.5 py-1 rounded-lg capitalize font-medium transition-colors ${
              filter === lvl
                ? 'bg-[#12372A] text-white'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* Legend & Simulation Notice */}
      <div className="absolute top-3 right-3 z-[1000] hidden sm:flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-stone-200/80 shadow-xs text-[11px] font-mono text-stone-600">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Low (&lt;35%)
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Mod (36-70%)
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500" /> High (71-85%)
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-600" /> Crit (&gt;85%)
        </div>
      </div>

      {/* Leaflet Map DOM Element */}
      <div ref={mapContainerRef} style={{ height }} className="w-full" />

      {/* Destination Preview Popover Drawer */}
      {activeDest && (
        <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-md z-[1000] bg-white/95 backdrop-blur-md p-4 rounded-xl border border-stone-200 shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <div className="text-[11px] font-mono text-stone-600 uppercase tracking-wide">
                {activeDest.region} · {activeDest.category}
              </div>
              <h4 className="font-display font-bold text-base text-stone-900 leading-tight">
                {activeDest.name}
              </h4>
            </div>
            <button
              onClick={() => setActiveDest(null)}
              className="text-stone-600 hover:text-stone-700 text-xs p-1"
            >
              ✕
            </button>
          </div>

          <p className="text-xs text-stone-600 line-clamp-2 mb-3">
            {activeDest.shortDescription}
          </p>

          <CrowdMeter
            score={activeDest.crowdScore}
            capacity={activeDest.capacity}
            currentVisitors={activeDest.currentVisitors}
            status={activeDest.crowdStatus}
            size="sm"
          />

          <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-stone-100 text-[11px] text-stone-600">
            <div className="flex items-center gap-1">
              <Thermometer className="w-3.5 h-3.5 text-stone-600" />
              <span>{activeDest.weather.tempC}°C</span>
            </div>
            <div className="flex items-center gap-1">
              <CloudRain className="w-3.5 h-3.5 text-stone-600" />
              <span>{activeDest.weather.rainProbability}% Rain</span>
            </div>
            <div className="flex items-center gap-1">
              <Wind className="w-3.5 h-3.5 text-stone-600" />
              <span>{activeDest.weather.windSpeedKmh} km/h</span>
            </div>
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-2 pt-2 border-t border-stone-100">
            {onSimulateSurge && (
              <button
                type="button"
                onClick={() => onSimulateSurge(activeDest.id)}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors"
              >
                <Zap className="w-3 h-3 text-rose-600" />
                Simulate Surge (+40%)
              </button>
            )}

            {onSelectDestination && (
              <button
                type="button"
                onClick={() => onSelectDestination(activeDest)}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#12372A] hover:bg-[#1a4a39] rounded-lg transition-colors ml-auto"
              >
                Details & Alternatives
                <ExternalLink className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
