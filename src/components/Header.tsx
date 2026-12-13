import React, { useState } from 'react';
import { ShieldCheck, Volume2, VolumeX, Eye, Sparkles, GraduationCap, AlertOctagon, Menu, X, Globe, Type, Activity } from 'lucide-react';
import { AccessibilitySettings } from '../types';

interface HeaderProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onQuickExit: () => void;
  accessibility: AccessibilitySettings;
  onUpdateAccessibility: (settings: Partial<AccessibilitySettings>) => void;
  onOpenDesignThinking: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  onQuickExit,
  accessibility,
  onUpdateAccessibility,
  onOpenDesignThinking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'pulse', label: 'Privacy Pulse', isNew: true },
    { id: 'check', label: 'Safety Check' },
    { id: 'map', label: 'Safety Map' },
    { id: 'explorer', label: 'Risk Explorer' },
    { id: 'plan', label: 'My Safety Plan' },
    { id: 'emergency', label: 'Emergency Help' },
  ];

  const cycleTextScale = () => {
    const scales: Array<'sm' | 'md' | 'lg' | 'xl'> = ['sm', 'md', 'lg', 'xl'];
    const currentIndex = scales.indexOf(accessibility.textScale);
    const nextIndex = (currentIndex + 1) % scales.length;
    onUpdateAccessibility({ textScale: scales[nextIndex] });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-xs">
      {/* Discreet Accessibility & Quick Exit Top Ribbon */}
      <div className="bg-slate-900 text-slate-100 px-3 sm:px-6 py-1.5 text-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="font-medium text-slate-300">Accessibility:</span>
          {/* Text Size Scaler */}
          <button
            onClick={cycleTextScale}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
            title="Adjust text size"
            aria-label={`Adjust text size, current: ${accessibility.textScale}`}
          >
            <Type className="w-3.5 h-3.5" />
            <span className="font-semibold uppercase tracking-wider">{accessibility.textScale}</span>
          </button>

          {/* High Contrast Mode */}
          <button
            onClick={() => onUpdateAccessibility({ highContrast: !accessibility.highContrast })}
            className={`flex items-center gap-1 px-2 py-0.5 rounded transition-colors ${
              accessibility.highContrast ? 'bg-amber-400 text-black font-bold' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
            title="Toggle high contrast mode"
            aria-label="Toggle high contrast"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Contrast</span>
          </button>

          {/* Auto Read-Aloud Toggle */}
          <button
            onClick={() => onUpdateAccessibility({ autoNarration: !accessibility.autoNarration })}
            className={`flex items-center gap-1 px-2 py-0.5 rounded transition-colors ${
              accessibility.autoNarration ? 'bg-teal-500 text-white font-semibold' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
            title="Toggle automatic speech narration"
            aria-label="Toggle auto voice narration"
          >
            {accessibility.autoNarration ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{accessibility.autoNarration ? 'Voice ON' : 'Voice'}</span>
          </button>

          {/* Academic Design Thinking Link */}
          <button
            onClick={onOpenDesignThinking}
            className="hidden md:flex items-center gap-1 px-2 py-0.5 rounded bg-purple-950/80 hover:bg-purple-900 text-purple-200 border border-purple-800/80 transition-colors"
            title="View B.Tech Cyber Security Design Thinking Model"
          >
            <GraduationCap className="w-3.5 h-3.5 text-purple-300" />
            <span>Design Thinking (B.Tech)</span>
          </button>
        </div>

        {/* Quick Exit Target & Panic Button */}
        <div className="flex items-center gap-2">
          <select
            value={accessibility.quickExitAction || 'disguise'}
            onChange={(e) =>
              onUpdateAccessibility({
                quickExitAction: e.target.value as 'disguise' | 'google' | 'weather' | 'blank',
              })
            }
            className="hidden sm:inline-block bg-slate-800 text-slate-300 text-[11px] rounded px-2 py-0.5 border border-slate-700 focus:outline-hidden"
            title="Choose where Quick Exit routes when triggered"
            aria-label="Quick Exit destination"
          >
            <option value="disguise">Exit mode: Recipe Disguise</option>
            <option value="google">Exit mode: Google</option>
            <option value="weather">Exit mode: Weather</option>
            <option value="blank">Exit mode: Blank Tab</option>
          </select>

          <button
            onClick={onQuickExit}
            className="flex items-center gap-1.5 px-3 py-1 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-bold rounded-sm shadow-xs transition-all animate-none text-xs tracking-wide"
            title="Instantly switch to safe disguise or neutral destination (or press Escape)"
            aria-label="Quick Exit to safe page"
          >
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>QUICK EXIT</span>
            <kbd className="hidden sm:inline-block ml-1 px-1.5 py-0.2 bg-rose-800 text-rose-100 rounded text-[10px] font-mono">Esc</kbd>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Tagline */}
          <button
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-3 text-left group focus:outline-hidden"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-700 to-indigo-600 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-slate-900 font-serif">SafeExit</span>
                <span className="text-[11px] font-medium text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200/80">Digital Safety</span>
              </div>
              <p className="text-xs text-slate-600 font-medium hidden sm:block">
                Your digital life. Your control. Your safety.
              </p>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-purple-100/90 text-purple-900 font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {item.id === 'pulse' && <Activity className="w-3.5 h-3.5 text-purple-600" />}
                  <span>{item.label}</span>
                  {item.isNew && (
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-teal-100 text-teal-800">
                      New
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenDesignThinking}
              className="p-2 text-purple-700 bg-purple-50 rounded-lg hover:bg-purple-100 text-xs font-semibold flex items-center gap-1"
            >
              <GraduationCap className="w-4 h-4" />
              <span>B.Tech</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-purple-100 bg-white px-4 pt-2 pb-4 space-y-1 shadow-lg">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onSelectTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-base font-medium flex items-center justify-between ${
                currentTab === item.id
                  ? 'bg-purple-100 text-purple-900 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-2">
                {item.id === 'pulse' && <Activity className="w-4 h-4 text-purple-600" />}
                <span>{item.label}</span>
                {item.isNew && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-teal-100 text-teal-800">
                    New
                  </span>
                )}
              </span>
              {currentTab === item.id && <span className="w-2 h-2 rounded-full bg-purple-600" />}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                onOpenDesignThinking();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 rounded-lg text-sm text-purple-800 bg-purple-50 font-medium flex items-center gap-2"
            >
              <GraduationCap className="w-4 h-4" />
              <span>B.Tech Cyber Security Design Thinking Showcase</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
