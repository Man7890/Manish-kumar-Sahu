import React from 'react';
import { Leaf, ShieldCheck, HeartHandshake, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-stone-200 bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
        {/* Brand Col */}
        <div className="space-y-3 md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-[#12372A] flex items-center justify-center text-[#A7D7C5]">
              <Leaf className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-lg text-[#12372A]">
              RouteSetu
            </span>
          </div>
          <p className="text-sm text-stone-600 max-w-md leading-relaxed">
            Adaptive eco-tourism planning engine using simulated crowd intelligence, weather signals, and destination capacity to redistribute visitors toward serene, low-impact local alternatives.
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-stone-600 pt-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Regional Focus: Bastar Eco-Tourism Corridor, Chhattisgarh</span>
          </div>
        </div>

        {/* Quick Nav */}
        <div className="space-y-2">
          <h5 className="text-xs font-mono font-semibold uppercase tracking-wider text-stone-900">
            Explorer
          </h5>
          <ul className="space-y-1.5 text-sm text-stone-600">
            <li>
              <button onClick={() => onNavigate('plan')} className="hover:text-[#12372A] transition-colors">
                Smart Trip Planner
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('map')} className="hover:text-[#12372A] transition-colors">
                Live Crowd Heatmap
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('dashboard')} className="hover:text-[#12372A] transition-colors">
                Command Center
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('simulator')} className="hover:text-[#12372A] transition-colors">
                Crowd Surge Simulator
              </button>
            </li>
          </ul>
        </div>

        {/* Engine Transparency */}
        <div className="space-y-2">
          <h5 className="text-xs font-mono font-semibold uppercase tracking-wider text-stone-900">
            Methodology
          </h5>
          <ul className="space-y-1.5 text-sm text-stone-600">
            <li>
              <button onClick={() => onNavigate('about')} className="hover:text-[#12372A] transition-colors">
                Load Balancing Formula
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('impact')} className="hover:text-[#12372A] transition-colors">
                Environmental & CO₂ Models
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('about')} className="hover:text-[#12372A] transition-colors">
                Community Homestay Impact
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600 font-mono">
        <div>
          Prototype Live Simulation · All crowd values and weather feeds demonstrate dynamic load-balancing principles.
        </div>
        <div className="flex items-center gap-4">
          <span>OpenStreetMap &amp; Open-Meteo Grounded</span>
          <span>·</span>
          <span>Zero-Pill Discipline</span>
        </div>
      </div>
    </footer>
  );
};
