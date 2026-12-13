import React, { useState, useEffect } from 'react';
import {
  Shield,
  Search,
  Compass,
  CheckCircle2,
  Volume2,
  VolumeX,
  ArrowRight,
  Lock,
  EyeOff,
  Sparkles,
  Smartphone,
  MapPin,
  Mail,
  Cloud,
  Home,
  CreditCard,
  AlertTriangle,
  HeartHandshake,
  ShieldCheck,
  Info,
} from 'lucide-react';
import { speechService } from '../services/speech';
import { AudioWaveform } from './AudioWaveform';
import { SafetyDomain } from '../types';

interface HeroLandingProps {
  onStartSafetyCheck: () => void;
  onGoToPrivacyPulse: () => void;
  onGoToEmergency: () => void;
  onExploreSafetyMap: (domain?: SafetyDomain) => void;
  onOpenRiskExplorer: () => void;
  autoNarration: boolean;
}

export const HeroLanding: React.FC<HeroLandingProps> = ({
  onStartSafetyCheck,
  onGoToPrivacyPulse,
  onGoToEmergency,
  onExploreSafetyMap,
  onOpenRiskExplorer,
  autoNarration,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const heroAudioScript = `Welcome to SafeExit. Your privacy belongs to you. Someone from your past may still have access to parts of your digital life. SafeExit helps you understand your digital safety and explore your next steps, one simple action at a time. Tap the large button to check your digital safety, or explore the six safety areas below.`;

  useEffect(() => {
    const unsub = speechService.subscribe(setIsSpeaking);
    if (autoNarration) {
      speechService.speak(heroAudioScript);
    }
    return () => {
      unsub();
      speechService.stop();
    };
  }, [autoNarration]);

  const toggleSpeech = () => {
    if (isSpeaking) {
      speechService.stop();
    } else {
      speechService.speak(heroAudioScript);
    }
  };

  const domainPreviews = [
    {
      domain: 'accounts' as SafetyDomain,
      title: 'My Accounts',
      desc: 'Email, social media, and recovery passwords.',
      icon: Mail,
      accent: 'border-purple-200 bg-purple-50/50 hover:bg-purple-50',
      iconColor: 'text-purple-700 bg-purple-100',
    },
    {
      domain: 'location' as SafetyDomain,
      title: 'My Location',
      desc: 'Map tracking, GPS pins, and family sharing.',
      icon: MapPin,
      accent: 'border-teal-200 bg-teal-50/50 hover:bg-teal-50',
      iconColor: 'text-teal-700 bg-teal-100',
    },
    {
      domain: 'devices' as SafetyDomain,
      title: 'My Devices',
      desc: 'Passcodes, touch ID, and connected tablets.',
      icon: Smartphone,
      accent: 'border-blue-200 bg-blue-50/50 hover:bg-blue-50',
      iconColor: 'text-blue-700 bg-blue-100',
    },
    {
      domain: 'cloud' as SafetyDomain,
      title: 'My Cloud',
      desc: 'Shared photos, drive documents, and backups.',
      icon: Cloud,
      accent: 'border-indigo-200 bg-indigo-50/50 hover:bg-indigo-50',
      iconColor: 'text-indigo-700 bg-indigo-100',
    },
    {
      domain: 'home' as SafetyDomain,
      title: 'My Connected Home',
      desc: 'Video doorbells, cameras, and smart locks.',
      icon: Home,
      accent: 'border-amber-200 bg-amber-50/50 hover:bg-amber-50',
      iconColor: 'text-amber-800 bg-amber-100',
    },
    {
      domain: 'money' as SafetyDomain,
      title: 'My Money',
      desc: 'Banking, payment apps, and store addresses.',
      icon: CreditCard,
      accent: 'border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50',
      iconColor: 'text-emerald-800 bg-emerald-100',
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Educational Self-Check Notice Banner */}
      <section className="bg-purple-50/80 border-b border-purple-100 py-3 px-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm text-purple-950">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-purple-700 shrink-0" />
            <span>
              <strong>Safe & Educational Self-Check:</strong> SafeExit does not connect to your accounts or perform intrusive surveillance scans. You remain in complete control of every action.
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <AudioWaveform isPlaying={isSpeaking} />
            <button
              onClick={toggleSpeech}
              className="flex items-center gap-1.5 px-3 py-1 rounded bg-white border border-purple-200 text-purple-800 hover:bg-purple-100 font-medium text-xs shadow-2xs transition-colors"
              aria-label="Listen to welcome introduction"
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-rose-600" /> : <Volume2 className="w-3.5 h-3.5 text-purple-600" />}
              <span>{isSpeaking ? 'Stop Voice' : 'Listen'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/80 text-purple-900 text-xs sm:text-sm font-semibold tracking-wide">
            <ShieldCheck className="w-4 h-4 text-purple-700" />
            <span>Digital Privacy & Freedom Companion</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-slate-900 tracking-tight leading-tight">
            Your privacy belongs to you.
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Someone from your past may still have access to parts of your digital life. SafeExit helps you understand your digital safety and explore your next steps, one simple action at a time.
          </p>

          {/* 3 Core SafeExit Pathways */}
          <div className="pt-4 max-w-4xl mx-auto">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
              Choose your path forward:
            </div>
            <div className="grid sm:grid-cols-3 gap-3.5 text-left">
              {/* Pathway 1: Protect My Privacy (Privacy Pulse) */}
              <button
                onClick={onGoToPrivacyPulse}
                className="p-5 rounded-2xl border-2 border-purple-600 bg-purple-50/70 hover:bg-purple-100/70 transition-all shadow-xs flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wide">
                      1. Prevention
                    </span>
                    <span className="text-[10px] font-bold bg-purple-200 text-purple-900 px-2 py-0.5 rounded-full">
                      New Pulse
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-purple-900">
                    Protect My Privacy
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Relationship Privacy Checkup & Guided Digital Footprint Scanner before conflicts occur.
                  </p>
                </div>
                <div className="text-xs font-semibold text-purple-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Start Privacy Pulse</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Pathway 2: Check My Digital Access (Quick Safety Check) */}
              <button
                onClick={onStartSafetyCheck}
                className="p-5 rounded-2xl border border-slate-200 hover:border-teal-400 bg-white hover:bg-teal-50/30 transition-all shadow-xs flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wide">
                      2. Self-Audit
                    </span>
                    <span className="text-[10px] font-medium text-slate-500">7 Questions</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-teal-900">
                    Check My Digital Access
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Quick interactive self-check to identify possible post-relationship access vectors.
                  </p>
                </div>
                <div className="text-xs font-semibold text-teal-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Take Safety Check</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Pathway 3: Help Me Regain Control (Safety Map & Remediation) */}
              <button
                onClick={() => onExploreSafetyMap()}
                className="p-5 rounded-2xl border border-slate-200 hover:border-indigo-400 bg-white hover:bg-indigo-50/30 transition-all shadow-xs flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wide">
                      3. Recovery
                    </span>
                    <span className="text-[10px] font-medium text-slate-500">6 Areas</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-indigo-900">
                    Help Me Regain Control
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Step-by-step assisted remediation with trauma-informed safety pauses.
                  </p>
                </div>
                <div className="text-xs font-semibold text-indigo-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Explore Safety Map</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            </div>

            <div className="pt-4 flex items-center justify-center">
              <button
                onClick={onGoToEmergency}
                className="inline-flex items-center gap-2 text-xs font-semibold text-rose-700 hover:text-rose-900 hover:underline"
              >
                <HeartHandshake className="w-4 h-4 text-rose-600" />
                <span>Need urgent crisis support or domestic violence helplines? Click here.</span>
              </button>
            </div>
          </div>

          {/* Gentle Reassurance */}
          <p className="text-xs sm:text-sm text-slate-500 flex items-center justify-center gap-2 pt-2">
            <Lock className="w-3.5 h-3.5 text-slate-400" />
            <span>No sign-in required &bull; No answers saved &bull; Completely confidential</span>
          </p>
        </div>
      </section>

      {/* 3 Visual Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-2">
            How SafeExit Works For You
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Simple, calm guidance designed for everyone—no technical background needed.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-7 border border-purple-100 shadow-xs hover:border-purple-300 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-lg mb-5">
                1
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2.5">
                Find possible access
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Answer gentle, plain-language questions with icons to discover where accounts, location, or devices might still be shared.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center text-purple-700 text-xs font-semibold">
              <span>Includes read-aloud voice support &bull; Takes 3 mins</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-7 border border-teal-100 shadow-xs hover:border-teal-300 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-lg mb-5">
                2
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2.5">
                Understand your options
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Learn what happens before you change any settings. We explain when a change might notify the other person so you can prioritize physical safety.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center text-teal-700 text-xs font-semibold">
              <span>Safety pauses &bull; No pressure or blame</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-7 border border-indigo-100 shadow-xs hover:border-indigo-300 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-lg mb-5">
                3
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2.5">
                Take safer next steps
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Follow visual, step-by-step guides with one action per screen. Move at your own speed with helpful buttons if an action feels unsafe right now.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center text-indigo-700 text-xs font-semibold">
              <span>Custom safety plan &bull; Safe to pause</span>
            </div>
          </div>
        </div>
      </section>

      {/* Six-Card Digital Safety Map Preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-semibold text-purple-700 uppercase tracking-wider mb-1">
              Interactive Dashboard
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
              The 6 Digital Safety Areas
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1">
              Select any area below to review step-by-step safety guides at your own pace.
            </p>
          </div>
          <button
            onClick={() => onExploreSafetyMap()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg flex items-center gap-2 shadow-xs transition-colors shrink-0"
          >
            <span>Open Full Safety Map</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {domainPreviews.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.domain}
                className={`rounded-2xl p-6 border transition-all ${d.accent} flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${d.iconColor}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-medium text-slate-600">5 Guided Steps</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1.5">{d.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{d.desc}</p>
                </div>
                <button
                  onClick={() => onExploreSafetyMap(d.domain)}
                  className="w-full py-2.5 px-3 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold rounded-lg border border-slate-200 hover:border-slate-300 shadow-2xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Check This Area</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visual Risk Explorer Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-lg">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-purple-200 text-xs font-semibold tracking-wide uppercase">
              Visual Educational Tool
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-snug">
              How Does Unwanted Digital Access Travel?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Explore our interactive diagram showing how one shared email or family account can silently branch out into phone tracking, photos, and connected cameras.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={onOpenRiskExplorer}
                className="px-6 py-3 bg-white hover:bg-slate-100 text-slate-950 font-semibold rounded-xl text-sm transition-colors flex items-center gap-2 shadow-xs"
              >
                <Compass className="w-4 h-4 text-purple-700" />
                <span>Open Risk Explorer Diagram</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy-First Design & Safe Exit Commitment */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xs">
          <div className="max-w-3xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-3">
              Our Privacy-First Safety Promise
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We know that using digital safety tools can be dangerous if someone is monitoring your phone. SafeExit was architected from the ground up to protect your immediate privacy.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center mb-3">
                <EyeOff className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">Zero Data Storage</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                Your answers, checklists, and clicks are never saved to cookies, local storage, or a remote server.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-800 flex items-center justify-center mb-3">
                <Lock className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">No Passwords Asked</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                We will never ask you to enter a password, bank PIN, or two-factor code. You stay in control.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-800 flex items-center justify-center mb-3">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">Quick Exit Disguise</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                Tap Quick Exit or press Esc at any second to swap this screen to an innocent cooking recipe immediately.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-800 flex items-center justify-center mb-3">
                <HeartHandshake className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">Trauma-Informed</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                No shaming, guilt, or urgent pushy commands. You decide if and when taking action is physically safe.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
