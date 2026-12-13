import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Volume2,
  VolumeX,
  RotateCcw,
  Pause,
  Play,
  HelpCircle,
  AlertTriangle,
  CheckCircle2,
  Shield,
  ShieldAlert,
  Smartphone,
  MapPin,
  Mail,
  Lock,
  Search,
  Eye,
  Settings,
  Users,
  Grid,
  Database,
  UserCheck,
  Home,
  Wifi,
  PowerOff,
  CreditCard,
  ShoppingBag,
  DollarSign,
  PhoneCall,
  LogOut,
  Folder,
  Image,
  Clock,
  Fingerprint,
  Info,
  X,
  ExternalLink,
} from 'lucide-react';
import { SafetyDomain, ReviewStatus } from '../types';
import { DOMAIN_GUIDES } from '../data/safetyData';
import { speechService } from '../services/speech';
import { AudioWaveform } from './AudioWaveform';

interface StepAssistantProps {
  domain: SafetyDomain;
  onBackToMap: () => void;
  onMarkReviewed: (domain: SafetyDomain) => void;
  autoNarration: boolean;
}

export const StepAssistant: React.FC<StepAssistantProps> = ({
  domain,
  onBackToMap,
  onMarkReviewed,
  autoNarration,
}) => {
  const guide = DOMAIN_GUIDES[domain];
  const [stepIndex, setStepIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showSafetyValveModal, setShowSafetyValveModal] = useState(false);

  const currentStep = guide.steps[stepIndex];
  const totalSteps = guide.steps.length;

  useEffect(() => {
    const unsub = speechService.subscribe(setIsSpeaking);
    return () => {
      unsub();
      speechService.stop();
    };
  }, []);

  // Auto speech on step change
  useEffect(() => {
    if (autoNarration && currentStep) {
      speechService.speak(currentStep.audioText);
    }
    return () => {
      speechService.stop();
    };
  }, [stepIndex, autoNarration]);

  const toggleSpeak = () => {
    if (!currentStep) return;
    if (isSpeaking) {
      speechService.stop();
    } else {
      speechService.speak(currentStep.audioText);
    }
  };

  const handleNext = () => {
    if (stepIndex < totalSteps - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      // Completed last step
      onMarkReviewed(domain);
      onBackToMap();
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
    }
  };

  // Helper to render realistic visual representation for low-literacy users
  const renderVisualIllustration = (graphic: string) => {
    switch (graphic) {
      case 'email_login':
        return (
          <div className="w-full max-w-md mx-auto p-4 bg-slate-900 rounded-2xl text-white shadow-md border border-slate-700">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-purple-400" />
                <span className="font-semibold text-sm">Personal Mail App</span>
              </div>
              <div className="w-7 h-7 rounded-full bg-purple-600 flex items-center justify-center text-xs font-bold">
                YOU
              </div>
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-slate-800 rounded-lg flex items-center justify-between">
                <span className="text-slate-300">Tap your profile avatar in the corner</span>
                <span className="px-2 py-0.5 rounded bg-purple-900/60 text-purple-300 font-mono">Top-Right</span>
              </div>
              <div className="p-2.5 bg-slate-800/60 rounded-lg text-slate-400">
                Choose &ldquo;Manage Your Account&rdquo;
              </div>
            </div>
          </div>
        );

      case 'profile_security':
      case 'device_list':
        return (
          <div className="w-full max-w-md mx-auto p-4 bg-white rounded-2xl shadow-md border border-slate-200">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-sm mb-3">
              <Shield className="w-4 h-4 text-purple-600" />
              <span>Signed-In Devices (Example View)</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-emerald-700" />
                  <div>
                    <div className="font-bold text-slate-900">Your Current Phone</div>
                    <div className="text-[11px] text-slate-500">Active Now &bull; This Device</div>
                  </div>
                </div>
                <span className="text-[11px] text-emerald-700 font-bold bg-white px-2 py-0.5 rounded">You</span>
              </div>
              <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-rose-700" />
                  <div>
                    <div className="font-bold text-slate-900">Unrecognized Tablet or PC</div>
                    <div className="text-[11px] text-slate-500">Logged in 2 days ago &bull; Different City</div>
                  </div>
                </div>
                <span className="text-[11px] text-rose-700 font-bold bg-white px-2 py-0.5 rounded">Review</span>
              </div>
            </div>
          </div>
        );

      case 'sign_out_action':
        return (
          <div className="w-full max-w-md mx-auto p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
            <LogOut className="w-10 h-10 text-rose-600 mx-auto mb-2" />
            <h4 className="font-bold text-slate-900 text-sm mb-1">Remove Device Button</h4>
            <p className="text-xs text-slate-600 mb-3">
              Tapping &ldquo;Sign Out&rdquo; removes that device&rsquo;s ability to open your account.
            </p>
            <div className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs">
              <span>Sign Out of This Device</span>
            </div>
          </div>
        );

      case 'recovery_check':
        return (
          <div className="w-full max-w-md mx-auto p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">Account Recovery Details</h4>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-600 font-medium">Recovery Phone Number:</span>
                <span className="font-bold text-slate-900">(***) ***-1234</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-600 font-medium">Backup Recovery Email:</span>
                <span className="font-bold text-slate-900">my-private@email.com</span>
              </div>
            </div>
          </div>
        );

      case 'active_share_pin':
      case 'maps_app':
      case 'sharing_list':
        return (
          <div className="w-full max-w-md mx-auto p-4 bg-teal-950 text-white rounded-2xl shadow-md border border-teal-800">
            <div className="flex items-center justify-between border-b border-teal-800/80 pb-2 mb-3 text-xs">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-teal-400" />
                <span className="font-bold">Location Sharing Menu</span>
              </div>
              <span className="text-teal-300">Google / Apple Maps</span>
            </div>
            <div className="p-3 bg-teal-900/60 rounded-xl border border-teal-700/60 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">Sharing Real-Time Pin</span>
                <span className="text-amber-300 font-mono text-[11px]">ACTIVE</span>
              </div>
              <div className="text-teal-200 text-[11px]">
                Look for: &ldquo;Until you turn this off&rdquo; next to any contact name.
              </div>
            </div>
          </div>
        );

      case 'pin_pad':
        return (
          <div className="w-48 mx-auto p-4 bg-slate-900 text-white rounded-2xl shadow-md text-center">
            <div className="text-xs text-slate-400 mb-3">Enter Passcode</div>
            <div className="flex justify-center gap-3 mb-4">
              <span className="w-3 h-3 rounded-full bg-purple-400" />
              <span className="w-3 h-3 rounded-full bg-purple-400" />
              <span className="w-3 h-3 rounded-full bg-slate-700" />
              <span className="w-3 h-3 rounded-full bg-slate-700" />
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs font-bold text-slate-200">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''].map((n, i) => (
                <div key={i} className="h-8 flex items-center justify-center rounded bg-slate-800">
                  {n}
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full max-w-md mx-auto p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center flex flex-col items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center mb-3">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">{currentStep.title}</h4>
            <p className="text-xs text-slate-600 max-w-xs">{currentStep.instruction}</p>
          </div>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 animate-fadeIn">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToMap}
          className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Safety Map</span>
        </button>

        <div className="flex items-center gap-2">
          <AudioWaveform isPlaying={isSpeaking} />
          <button
            onClick={toggleSpeak}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-semibold transition-colors"
          >
            {isSpeaking ? <VolumeX className="w-4 h-4 text-rose-600" /> : <Volume2 className="w-4 h-4 text-purple-700" />}
            <span>{isSpeaking ? 'Stop Voice' : 'Read Out Loud'}</span>
          </button>
        </div>
      </div>

      {/* Domain Header & Progress */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
              Assisted Safety Guide
            </span>
            <h1 className="text-2xl font-serif font-bold text-slate-900">
              {guide.title}
            </h1>
          </div>
          <div className="text-sm font-semibold text-slate-600">
            Step {stepIndex + 1} of {totalSteps}
          </div>
        </div>

        {/* Visual Progress Steps */}
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-300"
            style={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Single-Step Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md">
        {/* Step Badge */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-700 text-white font-bold flex items-center justify-center text-lg">
              {currentStep.stepNumber}
            </div>
            <div>
              <div className="text-xs text-slate-600 uppercase font-semibold">Current Action</div>
              <h2 className="text-xl font-bold text-slate-900">{currentStep.title}</h2>
            </div>
          </div>
        </div>

        {/* Main Instruction Text */}
        <div className="space-y-4 mb-8">
          <p className="text-lg sm:text-xl font-medium text-slate-800 leading-relaxed">
            &ldquo;{currentStep.instruction}&rdquo;
          </p>

          {currentStep.plainExplanation && (
            <p className="text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <strong>What this means:</strong> {currentStep.plainExplanation}
            </p>
          )}
        </div>

        {/* Visual Demonstration Illustration */}
        <div className="my-8 py-4">
          {renderVisualIllustration(currentStep.visualGraphic)}
        </div>

        {/* Warning Note if exists */}
        {currentStep.warningNote && (
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm leading-relaxed mb-6 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>{currentStep.warningNote}</div>
          </div>
        )}

        {/* Safety Valves & Help Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowHelpModal(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-semibold transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              <span>I need help understanding this</span>
            </button>

            <button
              onClick={() => setShowSafetyValveModal(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-semibold transition-colors"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>This action may not be safe for me right now</span>
            </button>
          </div>

          {/* Stepper Controls: Back, Repeat, Next */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end pt-3 sm:pt-0">
            <button
              onClick={handlePrev}
              disabled={stepIndex === 0}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1 transition-colors ${
                stepIndex === 0
                  ? 'text-slate-300 cursor-not-allowed'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              onClick={handleNext}
              className="px-6 py-2.5 bg-purple-700 hover:bg-purple-800 text-white text-sm font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors"
            >
              <span>{stepIndex === totalSteps - 1 ? 'Complete & Mark Reviewed' : 'Next Step'}</span>
              <ArrowRight className="w-4 h-4 text-purple-200" />
            </button>
          </div>
        </div>
      </div>

      {/* "I Need Help" Explanatory Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 font-serif font-bold text-slate-900 text-xl">
                <HelpCircle className="w-6 h-6 text-purple-600" />
                <span>Plain Language Help</span>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
              <p>
                <strong>What is happening on this step:</strong> {currentStep.instruction}
              </p>
              <p className="p-3 bg-purple-50 rounded-xl border border-purple-100 text-purple-950">
                You do not have to rush. If you cannot find this button on your phone, you can ask a trusted friend or librarian to help you navigate, or leave it for later.
              </p>
              {currentStep.safeAlternative && (
                <div className="p-3 bg-teal-50 rounded-xl border border-teal-100 text-teal-950 text-xs">
                  <strong>Gentle Alternative:</strong> {currentStep.safeAlternative}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-5 py-2.5 bg-purple-700 hover:bg-purple-800 text-white font-semibold rounded-xl text-xs transition-colors"
              >
                I Understand, Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* "This Action May Not Be Safe For Me Right Now" Safety Valve Modal */}
      {showSafetyValveModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-rose-200">
            <div className="flex items-center justify-between border-b border-rose-100 pb-3">
              <div className="flex items-center gap-2 font-serif font-bold text-rose-900 text-xl">
                <ShieldAlert className="w-6 h-6 text-rose-600" />
                <span>Your Safety Comes First</span>
              </div>
              <button
                onClick={() => setShowSafetyValveModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
              <p className="font-semibold text-rose-950">
                You never have to perform any digital action if you feel it could provoke anger, retaliation, or conflict.
              </p>

              <div className="p-3.5 bg-rose-50 rounded-xl border border-rose-100 text-rose-900 text-xs space-y-2">
                <div className="font-bold">Why some actions are risky:</div>
                <ul className="list-disc list-inside space-y-1">
                  <li>Changing shared passwords sends immediate email alerts.</li>
                  <li>Turning off location sharing notifies family sharing circles.</li>
                  <li>Signing out a tablet in another home can alert the person using it.</li>
                </ul>
              </div>

              <div className="p-3.5 bg-teal-50 rounded-xl border border-teal-100 text-teal-950 text-xs space-y-1">
                <div className="font-bold">Safer Alternatives You Can Use:</div>
                <p>1. Keep the account open, but do not send private messages from it.</p>
                <p>2. Use a public library or friend&rsquo;s phone for legal/medical communication.</p>
                <p>3. Talk with a confidential domestic violence advocate before disconnecting shared services.</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-2">
              <button
                onClick={() => {
                  setShowSafetyValveModal(false);
                  handleNext();
                }}
                className="w-full sm:w-auto px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl text-xs transition-colors"
              >
                Skip This Step Safely
              </button>
              <button
                onClick={() => setShowSafetyValveModal(false)}
                className="w-full sm:w-auto px-4 py-2.5 bg-purple-700 hover:bg-purple-800 text-white font-semibold rounded-xl text-xs transition-colors"
              >
                Return to Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
