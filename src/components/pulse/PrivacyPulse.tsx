import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Activity,
  CheckCircle2,
  AlertCircle,
  Clock,
  Volume2,
  VolumeX,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Info,
  HelpCircle,
  KeyRound,
  MapPin,
  Cloud,
  Smartphone,
  ShieldAlert,
  CreditCard,
  Home,
  Check,
  AlertTriangle,
  Lock,
  ListChecks,
  Compass,
  HeartHandshake,
  ExternalLink,
  ChevronRight,
  Printer,
  Sparkles,
} from 'lucide-react';
import { PULSE_QUESTIONS, PULSE_FOOTPRINT_CHECKS, PULSE_ACTION_ITEMS } from '../../data/pulseData';
import { AnswerValue, PulseStatus, SafetyDomain, PulseActionItem } from '../../types';
import { speechService } from '../../services/speech';
import { AudioWaveform } from '../AudioWaveform';

interface PrivacyPulseProps {
  onGoToQuickCheck: () => void;
  onGoToSafetyMap: (domain?: SafetyDomain) => void;
  autoNarration: boolean;
}

type PulseSubView = 'checkup' | 'scanner' | 'report' | 'plan';

export const PrivacyPulse: React.FC<PrivacyPulseProps> = ({
  onGoToQuickCheck,
  onGoToSafetyMap,
  autoNarration,
}) => {
  const [subView, setSubView] = useState<PulseSubView>('checkup');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [pulseAnswers, setPulseAnswers] = useState<Record<string, AnswerValue>>({});
  const [scannerStatuses, setScannerStatuses] = useState<Record<SafetyDomain, PulseStatus>>({
    accounts: 'not_checked',
    location: 'not_checked',
    devices: 'not_checked',
    cloud: 'not_checked',
    home: 'not_checked',
    money: 'not_checked',
  });
  const [activeScannerDomain, setActiveScannerDomain] = useState<SafetyDomain>('accounts');
  const [actionItems, setActionItems] = useState<PulseActionItem[]>(PULSE_ACTION_ITEMS);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [hasConfirmedPrintSafety, setHasConfirmedPrintSafety] = useState(false);

  const currentQ = PULSE_QUESTIONS[currentQIndex];
  const activeFootprint = PULSE_FOOTPRINT_CHECKS[activeScannerDomain];

  useEffect(() => {
    const unsub = speechService.subscribe(setIsSpeaking);
    return () => {
      unsub();
      speechService.stop();
    };
  }, []);

  // Voice narration triggers on question / scanner change
  useEffect(() => {
    if (autoNarration) {
      if (subView === 'checkup' && currentQ) {
        speechService.speak(currentQ.audioText);
      } else if (subView === 'scanner' && activeFootprint) {
        speechService.speak(activeFootprint.audioText);
      }
    }
    return () => {
      speechService.stop();
    };
  }, [subView, currentQIndex, activeScannerDomain, autoNarration]);

  const toggleSpeak = (text: string) => {
    if (isSpeaking) {
      speechService.stop();
    } else {
      speechService.speak(text);
    }
  };

  const handleSelectAnswer = (ans: AnswerValue) => {
    if (!currentQ) return;
    setPulseAnswers((prev) => ({ ...prev, [currentQ.id]: ans }));

    // Automatically map into scanner statuses as guidance
    const domain = currentQ.category;
    if (ans === 'yes') {
      setScannerStatuses((prev) => ({ ...prev, [domain]: 'needs_attention' }));
    } else if (ans === 'no' && scannerStatuses[domain] === 'not_checked') {
      setScannerStatuses((prev) => ({ ...prev, [domain]: 'reviewed' }));
    }

    if (currentQIndex < PULSE_QUESTIONS.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      setSubView('report');
      if (autoNarration) {
        speechService.speak(
          'Privacy Checkup complete. Review your personalized Visual Privacy Report and explore the Guided Digital Footprint Scanner.'
        );
      }
    }
  };

  // Keyboard navigation for questionnaire: 1 = Yes, 2 = No, 3 = Not Sure, ArrowLeft = Back
  useEffect(() => {
    if (subView !== 'checkup') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '1') handleSelectAnswer('yes');
      else if (e.key === '2') handleSelectAnswer('no');
      else if (e.key === '3') handleSelectAnswer('not_sure');
      else if (e.key === 'ArrowLeft' && currentQIndex > 0) {
        setCurrentQIndex(currentQIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [subView, currentQIndex]);

  const toggleActionItem = (id: string) => {
    setActionItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isCompleted: !item.isCompleted } : item))
    );
  };

  const getCategoryStatus = (category: SafetyDomain): PulseStatus => {
    return scannerStatuses[category] || 'not_checked';
  };

  const renderStatusBadge = (status: PulseStatus) => {
    if (status === 'reviewed') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Reviewed</span>
        </span>
      );
    }
    if (status === 'needs_attention') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-200">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Needs attention</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
        <Clock className="w-3.5 h-3.5 text-slate-500" />
        <span>Not checked</span>
      </span>
    );
  };

  const domainIcons: Record<SafetyDomain, React.FC<{ className?: string }>> = {
    accounts: KeyRound,
    location: MapPin,
    devices: Smartphone,
    cloud: Cloud,
    home: Home,
    money: CreditCard,
  };

  const domainColors: Record<SafetyDomain, { bg: string; text: string; border: string }> = {
    accounts: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    location: { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' },
    devices: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    cloud: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
    home: { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-200' },
    money: { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-200' },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10 animate-fadeIn">
      {/* Privacy Pulse Top Banner & Intro */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-10 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-purple-200 text-xs font-semibold tracking-wide uppercase">
            <Activity className="w-4 h-4 text-teal-400" />
            <span>Proactive Digital Health & Prevention</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight">
            SafeExit Privacy Pulse
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            The best digital safety happens before a relationship crisis occurs. Privacy Pulse combines a healthy Relationship Privacy Checkup with an illustrated Digital Footprint Scanner to help you establish safe digital boundaries with confidence.
          </p>

          {/* Educational Disclaimer */}
          <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 text-xs text-purple-200 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
            <span>
              <strong>Authentic Manual Guidance:</strong> Privacy Pulse does not run invasive live spyware scans or secretly access your device settings. All verifications are guided, educational checks that you perform manually on your own terms.
            </span>
          </div>
        </div>
      </div>

      {/* 3 Core SafeExit Pathways Bridge (Prompt Requirement #7) */}
      <section className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-xs">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
          SafeExit 3-Stage Safety Framework:
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          {/* Pathway 1 */}
          <div className="p-4 rounded-xl border-2 border-purple-600 bg-purple-50/70 text-purple-950 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase tracking-wide text-purple-800">
                  Stage 1 &bull; Prevention
                </span>
                <span className="text-[10px] font-bold bg-purple-200 text-purple-900 px-2 py-0.5 rounded-full">Active</span>
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-1">Protect My Privacy</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Early awareness checkup and guided footprint scanner before relationship conflicts arise.
              </p>
            </div>
          </div>

          {/* Pathway 2 */}
          <button
            onClick={onGoToQuickCheck}
            className="p-4 rounded-xl border border-slate-200 hover:border-teal-400 bg-slate-50/60 hover:bg-teal-50/40 text-left transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-teal-700 mb-1">
                Stage 2 &bull; Self-Audit
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-1 group-hover:text-teal-800 flex items-center justify-between">
                <span>Check My Digital Access</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                7-question post-breakup rapid self-check with category risk prioritization.
              </p>
            </div>
          </button>

          {/* Pathway 3 */}
          <button
            onClick={() => onGoToSafetyMap()}
            className="p-4 rounded-xl border border-slate-200 hover:border-indigo-400 bg-slate-50/60 hover:bg-indigo-50/40 text-left transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-indigo-700 mb-1">
                Stage 3 &bull; Recovery
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-1 group-hover:text-indigo-800 flex items-center justify-between">
                <span>Help Me Regain Control</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                6-domain guided safety map with trauma-informed safety pauses and step-by-step assistance.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Navigation Sub-Tabs for Privacy Pulse */}
      <div className="flex items-center gap-1.5 sm:gap-2 border-b border-slate-200 pb-2 overflow-x-auto text-xs sm:text-sm font-semibold">
        <button
          onClick={() => {
            speechService.stop();
            setSubView('checkup');
          }}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
            subView === 'checkup'
              ? 'bg-purple-700 text-white shadow-xs font-bold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>1. Relationship Privacy Checkup</span>
        </button>

        <button
          onClick={() => {
            speechService.stop();
            setSubView('scanner');
          }}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
            subView === 'scanner'
              ? 'bg-purple-700 text-white shadow-xs font-bold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>2. Digital Footprint Scanner</span>
        </button>

        <button
          onClick={() => {
            speechService.stop();
            setSubView('report');
          }}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
            subView === 'report'
              ? 'bg-purple-700 text-white shadow-xs font-bold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>3. Visual Privacy Report</span>
        </button>

        <button
          onClick={() => {
            speechService.stop();
            setSubView('plan');
          }}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
            subView === 'plan'
              ? 'bg-purple-700 text-white shadow-xs font-bold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <ListChecks className="w-4 h-4" />
          <span>4. Privacy Action Plan</span>
        </button>
      </div>

      {/* MODULE 1: Relationship Privacy Checkup */}
      {subView === 'checkup' && currentQ && (
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Progress */}
          <div>
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-600 mb-2">
              <span>Question {currentQIndex + 1} of {PULSE_QUESTIONS.length}</span>
              <span className="text-purple-700">{currentQ.categoryTitle}</span>
            </div>
            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${((currentQIndex + 1) / PULSE_QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm relative">
            {/* Header & Voice */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                  <Activity className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {currentQ.categoryTitle}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <AudioWaveform isPlaying={isSpeaking} />
                <button
                  onClick={() => toggleSpeak(currentQ.audioText)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-semibold transition-colors"
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4 text-rose-600" /> : <Volume2 className="w-4 h-4 text-purple-700" />}
                  <span>{isSpeaking ? 'Stop Voice' : 'Listen'}</span>
                </button>
              </div>
            </div>

            {/* Question Text */}
            <div className="space-y-3 mb-8">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 leading-snug">
                {currentQ.questionText}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {currentQ.subText}
              </p>
            </div>

            {/* Big Touch-Friendly Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <button
                onClick={() => handleSelectAnswer('yes')}
                className={`p-5 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                  pulseAnswers[currentQ.id] === 'yes'
                    ? 'border-purple-600 bg-purple-50 text-purple-900 font-bold'
                    : 'border-slate-200 hover:border-purple-300 hover:bg-purple-50/30 text-slate-800'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <span className="text-lg font-bold">Yes</span>
                <span className="text-xs text-slate-500">Key: [ 1 ]</span>
              </button>

              <button
                onClick={() => handleSelectAnswer('no')}
                className={`p-5 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                  pulseAnswers[currentQ.id] === 'no'
                    ? 'border-teal-600 bg-teal-50 text-teal-900 font-bold'
                    : 'border-slate-200 hover:border-teal-300 hover:bg-teal-50/30 text-slate-800'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <span className="text-lg font-bold">No</span>
                <span className="text-xs text-slate-500">Key: [ 2 ]</span>
              </button>

              <button
                onClick={() => handleSelectAnswer('not_sure')}
                className={`p-5 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                  pulseAnswers[currentQ.id] === 'not_sure'
                    ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold'
                    : 'border-slate-200 hover:border-amber-300 hover:bg-amber-50/30 text-slate-800'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <span className="text-lg font-bold">Not Sure</span>
                <span className="text-xs text-slate-500">Key: [ 3 ]</span>
              </button>
            </div>

            {/* Prevention Insight Box */}
            <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-100 text-xs sm:text-sm text-purple-950 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
              <div>
                <strong>Healthy Boundary Tip:</strong> {currentQ.preventionTip}
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-100 text-sm">
              <button
                onClick={() => setCurrentQIndex(Math.max(0, currentQIndex - 1))}
                disabled={currentQIndex === 0}
                className={`flex items-center gap-1 font-semibold ${
                  currentQIndex === 0
                    ? 'text-slate-300 cursor-not-allowed'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs text-slate-500 italic">
                Choose an option to proceed
              </span>

              {pulseAnswers[currentQ.id] && (
                <button
                  onClick={() => {
                    if (currentQIndex < PULSE_QUESTIONS.length - 1) {
                      setCurrentQIndex(currentQIndex + 1);
                    } else {
                      setSubView('report');
                    }
                  }}
                  className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white font-semibold rounded-lg text-xs flex items-center gap-1.5"
                >
                  <span>{currentQIndex < PULSE_QUESTIONS.length - 1 ? 'Next' : 'View Report'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODULE 2: Guided Digital Footprint Scanner */}
      {subView === 'scanner' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: 6 Scanner Categories */}
          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 bg-white rounded-2xl border border-slate-200">
              <h3 className="text-sm font-bold text-slate-900 mb-1">
                6 Digital Footprint Categories
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Select a category below to view illustrated instructions showing where to inspect real settings on your phone and apps.
              </p>
            </div>

            {Object.keys(PULSE_FOOTPRINT_CHECKS).map((key) => {
              const catKey = key as SafetyDomain;
              const check = PULSE_FOOTPRINT_CHECKS[catKey];
              const Icon = domainIcons[catKey];
              const isSelected = activeScannerDomain === catKey;
              const status = getCategoryStatus(catKey);

              return (
                <button
                  key={catKey}
                  onClick={() => {
                    speechService.stop();
                    setActiveScannerDomain(catKey);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-purple-900 text-white border-purple-950 shadow-md scale-[1.01]'
                      : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-purple-800 text-purple-200' : 'bg-purple-100 text-purple-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-sm truncate">{check.title}</div>
                      <div className={`text-xs truncate ${isSelected ? 'text-purple-300' : 'text-slate-500'}`}>
                        {check.appName}
                      </div>
                    </div>
                  </div>

                  <div>
                    {isSelected ? (
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-purple-800 text-purple-100">
                        Inspecting
                      </span>
                    ) : (
                      renderStatusBadge(status)
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Illustrated Inspection Deck */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                  Interactive Guided Verification
                </span>
                <h2 className="text-2xl font-serif font-bold text-slate-900">
                  {activeFootprint.title}
                </h2>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">
                  Target: {activeFootprint.appName}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <AudioWaveform isPlaying={isSpeaking} />
                <button
                  onClick={() => toggleSpeak(activeFootprint.audioText)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-semibold"
                >
                  {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-rose-600" /> : <Volume2 className="w-3.5 h-3.5 text-purple-700" />}
                  <span>{isSpeaking ? 'Stop' : 'Read Guide'}</span>
                </button>
              </div>
            </div>

            {/* Plain English Metaphor */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1">
              <div className="font-bold text-slate-900">Plain-Language Meaning:</div>
              <p>{activeFootprint.plainMeaning}</p>
            </div>

            {/* What this check reveals */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                What this settings area reveals:
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-purple-50/50 p-3.5 rounded-xl border border-purple-100">
                {activeFootprint.whatItReveals}
              </p>
            </div>

            {/* Step-by-Step Instructions */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                How to check in your actual device / app:
              </h4>
              <div className="space-y-2">
                {activeFootprint.stepsToVerify.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm">
                    <span className="w-6 h-6 rounded-full bg-purple-700 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                      {idx + 1}
                    </span>
                    <span className="text-slate-800 leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety Caution Warning */}
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs leading-relaxed flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>{activeFootprint.safetyCaution}</div>
            </div>

            {/* Manual Verification State Buttons */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-600">
                Set status for this category:
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setScannerStatuses((prev) => ({ ...prev, [activeScannerDomain]: 'needs_attention' }))
                  }
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                    scannerStatuses[activeScannerDomain] === 'needs_attention'
                      ? 'bg-amber-100 text-amber-900 border-amber-300'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  Mark as Needs Attention
                </button>
                <button
                  onClick={() =>
                    setScannerStatuses((prev) => ({ ...prev, [activeScannerDomain]: 'reviewed' }))
                  }
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                    scannerStatuses[activeScannerDomain] === 'reviewed'
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  Mark as Reviewed by You
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 3: Visual Privacy Report */}
      {subView === 'report' && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <div className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-1">
                Visual Assessment Summary
              </div>
              <h2 className="text-3xl font-serif font-bold text-slate-900">
                Your Visual Privacy Report
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                A nonjudgmental snapshot of shared access areas across your accounts and devices.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setSubView('checkup');
                  setCurrentQIndex(0);
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Checkup</span>
              </button>
            </div>
          </div>

          {/* Educational Safety Banner */}
          <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 text-purple-950 text-xs sm:text-sm leading-relaxed flex items-start gap-3">
            <Info className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" />
            <div>
              <strong>Responsible Cybersecurity Standard:</strong> SafeExit explains potential exposure vectors in simple language. We never make ungrounded accusations or claim that surveillance is confirmed without technical forensic evidence.
            </div>
          </div>

          {/* 6 Category Summary Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(Object.keys(PULSE_FOOTPRINT_CHECKS) as SafetyDomain[]).map((catKey) => {
              const check = PULSE_FOOTPRINT_CHECKS[catKey];
              const Icon = domainIcons[catKey];
              const status = getCategoryStatus(catKey);
              const color = domainColors[catKey];

              return (
                <div
                  key={catKey}
                  className={`p-5 rounded-2xl border transition-all ${color.bg} ${color.border} flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-10 h-10 rounded-xl bg-white flex items-center justify-center ${color.text} shadow-2xs`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>{renderStatusBadge(status)}</div>
                    </div>

                    <h3 className="font-bold text-slate-900 text-base mb-1">{check.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {status === 'needs_attention'
                        ? 'Potential boundary overlap identified. Verify active sessions or location sharing settings.'
                        : status === 'reviewed'
                        ? 'You have manually verified this area during this session.'
                        : 'Not yet inspected. Follow our guided check to confirm settings.'}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setActiveScannerDomain(catKey);
                      setSubView('scanner');
                    }}
                    className="w-full py-2 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-lg border border-slate-200 flex items-center justify-center gap-1 transition-colors"
                  >
                    <span>View Guided Verification</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Next Steps CTA */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-slate-500">
              Ready to take gentle action at your own speed?
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSubView('plan')}
                className="px-6 py-3 bg-purple-700 hover:bg-purple-800 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-xs flex items-center gap-2"
              >
                <ListChecks className="w-4 h-4 text-purple-200" />
                <span>Open Personalized Action Plan</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 4: Personalized Privacy Action Plan */}
      {subView === 'plan' && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <div className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-1">
                Prevention & Early Awareness
              </div>
              <h2 className="text-3xl font-serif font-bold text-slate-900">
                Personalized Privacy Action Plan
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Proactive steps to safeguard your independence before conflicts or relationship crisis arise.
              </p>
            </div>

            <button
              onClick={() => setShowPrintModal(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>Print or Save Plan</span>
            </button>
          </div>

          {/* Progress Tracker */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
            <span className="text-slate-700 font-medium">
              Completed {actionItems.filter((i) => i.isCompleted).length} of {actionItems.length} recommendations
            </span>
            <span className="font-bold text-purple-700">
              {Math.round((actionItems.filter((i) => i.isCompleted).length / actionItems.length) * 100)}%
            </span>
          </div>

          {/* Action Cards */}
          <div className="space-y-4">
            {actionItems.map((item) => {
              return (
                <div
                  key={item.id}
                  className={`p-6 rounded-2xl border transition-all ${
                    item.isCompleted
                      ? 'bg-emerald-50/40 border-emerald-200 opacity-90'
                      : 'bg-white border-slate-200 shadow-2xs'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            item.difficulty === 'Easy'
                              ? 'bg-emerald-100 text-emerald-800'
                              : item.difficulty === 'Moderate'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-900 border border-amber-300'
                          }`}
                        >
                          {item.difficulty}
                        </span>
                        <span className="text-xs uppercase font-semibold text-slate-500">
                          {item.category}
                        </span>
                      </div>

                      <h3 className={`text-base font-bold ${item.isCompleted ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {item.actionText}
                      </p>

                      <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 border border-slate-200 space-y-1">
                        <div>
                          <strong>Why it matters:</strong> {item.whyItMatters}
                        </div>
                        <div className="text-amber-900 font-medium">
                          <strong>Consequence warning:</strong> {item.consequenceWarning}
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 pt-2 sm:pt-0">
                      <button
                        onClick={() => toggleActionItem(item.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                          item.isCompleted
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{item.isCompleted ? 'Completed' : 'Mark as Done'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Safety Print / Download Warning Modal */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-amber-200">
            <div className="flex items-center gap-2 font-serif font-bold text-amber-950 text-xl border-b border-amber-100 pb-3">
              <ShieldAlert className="w-6 h-6 text-amber-600" />
              <span>Physical Privacy Reminder</span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p className="font-semibold text-rose-900">
                Notice: Saved PDF files or paper printouts can be discovered by a partner who shares your computer or printer.
              </p>
              <p>
                Only print or save this plan if you are on a private computer in a secure location.
              </p>
              <label className="flex items-start gap-2 pt-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasConfirmedPrintSafety}
                  onChange={(e) => setHasConfirmedPrintSafety(e.target.checked)}
                  className="mt-0.5 rounded text-purple-600"
                />
                <span>I confirm that saving or printing this document is physically safe for me.</span>
              </label>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 text-xs">
              <button
                onClick={() => setShowPrintModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
              >
                Cancel
              </button>
              <button
                disabled={!hasConfirmedPrintSafety}
                onClick={() => {
                  setShowPrintModal(false);
                  window.print();
                }}
                className={`px-5 py-2 font-semibold rounded-xl text-white ${
                  hasConfirmedPrintSafety
                    ? 'bg-purple-700 hover:bg-purple-800 shadow-xs'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                Print Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
