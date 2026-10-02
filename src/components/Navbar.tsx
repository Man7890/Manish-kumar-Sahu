import React, { useState } from 'react';
import { Menu, X, Compass, Activity, Zap, BarChart2, Bookmark, Leaf } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { savedTrips, simulationState } = useApp();

  const navLinks = [
    { id: 'plan', label: 'Plan Trip', icon: Compass },
    { id: 'itinerary', label: 'Itinerary', icon: Leaf },
    { id: 'map', label: 'Live Map', icon: Activity },
    { id: 'dashboard', label: 'Command Center', icon: BarChart2 },
    { id: 'simulator', label: 'Surge Simulator', icon: Zap },
    { id: 'impact', label: 'Impact Report', icon: BarChart2 },
    { id: 'saved', label: `Saved (${savedTrips.length})`, icon: Bookmark },
  ];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F6F8F5]/90 backdrop-blur-md border-b border-stone-200/80">
      {/* Zone 1, 2, 3 Strict Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => handleNavClick('landing')}
          className="flex items-center gap-2 text-left group transition-transform active:scale-95"
        >
          <div className="w-8 h-8 rounded-lg bg-[#12372A] flex items-center justify-center text-[#A7D7C5] shadow-xs">
            <Leaf className="w-4 h-4" />
          </div>
          <span className="font-display font-black text-xl text-[#12372A] tracking-tight">
            RouteSetu
          </span>
        </button>

        {/* Zone 2: 4-6 text navigation links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-600">
          {navLinks.map((link) => {
            const isActive = currentTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative py-1 transition-colors hover:text-[#12372A] whitespace-nowrap ${
                  isActive ? 'text-[#12372A] font-semibold' : 'text-stone-600'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2E7D5B] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1-2 primary actions */}
        <div className="flex items-center gap-3">
          {simulationState.isSimulating && (
            <button
              onClick={() => handleNavClick('simulator')}
              className="hidden sm:flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 border border-amber-300 font-mono"
            >
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              Surge Active
            </button>
          )}

          <button
            onClick={() => handleNavClick('simulator')}
            className="hidden sm:inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-semibold text-[#12372A] bg-[#A7D7C5]/30 hover:bg-[#A7D7C5]/50 border border-[#2E7D5B]/30 rounded-lg transition-colors whitespace-nowrap"
          >
            <Zap className="w-3.5 h-3.5 mr-1.5 text-[#2E7D5B]" />
            What-If Simulator
          </button>

          <button
            onClick={() => handleNavClick('plan')}
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white bg-[#12372A] hover:bg-[#1f4e3c] rounded-lg shadow-xs transition-colors whitespace-nowrap"
          >
            Plan Smart Trip
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/50"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-stone-200 bg-[#F6F8F5] px-4 pt-2 pb-4 space-y-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = currentTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors text-left ${
                  isActive
                    ? 'bg-[#12372A] text-white font-medium'
                    : 'text-stone-700 hover:bg-stone-200/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
