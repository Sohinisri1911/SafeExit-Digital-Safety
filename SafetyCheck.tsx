import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Mail,
  KeyRound,
  Smartphone,
  Home,
  BellRing,
  CreditCard,
  Volume2,
  VolumeX,
  CheckCircle,
  XCircle,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  Info,
  ListChecks,
  Compass,
} from 'lucide-react';
import { QUESTIONS_DATA } from '../data/safetyData';
import { AnswerValue, Question, SafetyDomain } from '../types';
import { speechService } from '../services/speech';
import { AudioWaveform } from './AudioWaveform';

interface SafetyCheckProps {
  answers: Record<string, AnswerValue>;
  onSetAnswer: (questionId: string, answer: AnswerValue) => void;
  onResetAnswers: () => void;
  onGoToPlan: () => void;
  onGoToMapDomain: (domain: SafetyDomain) => void;
  autoNarration: boolean;
}

export const SafetyCheck: React.FC<SafetyCheckProps> = ({
  answers,
  onSetAnswer,
  onResetAnswers,
  onGoToPlan,
  onGoToMapDomain,
  autoNarration,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentQ: Question | undefined = QUESTIONS_DATA[currentIndex];

  const iconMap: Record<string, React.FC<{ className?: string }>> = {
    MapPin,
    Mail,
    KeyRound,
    Smartphone,
    Home,
    BellRing,
    CreditCard,
  };

  useEffect(() => {
    const unsub = speechService.subscribe(setIsSpeaking);
    return () => {
      unsub();
      speechService.stop();
    };
  }, []);

  // When moving to another question, speak if autoNarration is enabled
  useEffect(() => {
    if (!isCompleted && currentQ && autoNarration) {
      speechService.speak(currentQ.audioText);
    }
    return () => {
      speechService.stop();
    };
  }, [currentIndex, isCompleted, autoNarration]);

  const speakCurrent = () => {
    if (!currentQ) return;
    if (isSpeaking) {
      speechService.stop();
    } else {
      speechService.speak(currentQ.audioText);
    }
  };

  const handleSelectAnswer = (ans: AnswerValue) => {
    if (!currentQ) return;
    onSetAnswer(currentQ.id, ans);

    if (currentIndex < QUESTIONS_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsCompleted(true);
      if (autoNarration) {
        speechService.speak(
          'You have completed the self-check. Here is your personalized educational summary grouped by category. You can now explore your options or view your customized safety plan.'
        );
      }
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleRestart = () => {
    onResetAnswers();
    setCurrentIndex(0);
    setIsCompleted(false);
    speechService.stop();
  };

  // Keyboard navigation support: 1 = Yes, 2 = No, 3 = Not Sure, ArrowLeft = Prev
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isCompleted) return;
      if (e.key === '1') {
        handleSelectAnswer('yes');
      } else if (e.key === '2') {
        handleSelectAnswer('no');
      } else if (e.key === '3') {
        handleSelectAnswer('not_sure');
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, isCompleted]);

  // Render Completion Summary
  if (isCompleted) {
    const yesCount = Object.values(answers).filter((v) => v === 'yes').length;
    const notSureCount = Object.values(answers).filter((v) => v === 'not_sure').length;
    const noCount = Object.values(answers).filter((v) => v === 'no').length;

    // Categories
    const locationStatus = answers['q-location'];
    const accountStatus = answers['q-accounts'] || answers['q-passwords'];
    const deviceStatus = answers['q-devices'] || answers['q-unfamiliar'];
    const homeStatus = answers['q-home'];
    const moneyStatus = answers['q-money'];

    return (
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
        {/* Header Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-purple-100 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
                <CheckCircle className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
                  Your Digital Safety Summary
                </h1>
                <p className="text-slate-600 text-sm">
                  Educational self-check complete &bull; No answers saved
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleRestart}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Start Over</span>
              </button>
            </div>
          </div>

          {/* Educational Disclaimer - Prompt Rule: Never label user as safe or unsafe solely based on answers */}
          <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 text-purple-950 text-sm leading-relaxed mb-8 flex items-start gap-3">
            <Info className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" />
            <div>
              <strong>Important Context:</strong> This questionnaire is an educational self-check, not a forensic scan or definitive diagnosis. Digital safety is a personal journey, and there is no simple label of &ldquo;safe&rdquo; or &ldquo;unsafe&rdquo;. The suggestions below help you prioritize what to explore first at your own comfortable pace.
            </div>
          </div>

          {/* Categorized Priority Areas */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span>Personalized Review Areas</span>
              <span className="text-xs font-normal text-slate-500">
                ({yesCount} identified possible access, {notSureCount} to double-check)
              </span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* Category 1: Location & Travel */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <MapPin className="w-4 h-4 text-teal-600" />
                    <span>Location & Travel</span>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                    locationStatus === 'yes'
                      ? 'bg-amber-100 text-amber-900'
                      : locationStatus === 'not_sure'
                      ? 'bg-slate-200 text-slate-800'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}>
                    {locationStatus === 'yes' ? 'High Priority' : locationStatus === 'not_sure' ? 'Worth Checking' : 'Low Concern'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {locationStatus === 'yes'
                    ? 'Your answers indicate your real-time GPS or travel history may be visible to a former partner via maps or family sharing.'
                    : 'Check your Google Maps and Apple Find My sharing list to be confident no active sharing links remain.'}
                </p>
                <button
                  onClick={() => onGoToMapDomain('location')}
                  className="text-xs font-semibold text-teal-700 hover:text-teal-900 flex items-center gap-1"
                >
                  <span>Review Location Guide</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {/* Category 2: Email & Passwords */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <Mail className="w-4 h-4 text-purple-600" />
                    <span>Accounts & Passwords</span>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                    accountStatus === 'yes'
                      ? 'bg-amber-100 text-amber-900'
                      : accountStatus === 'not_sure'
                      ? 'bg-slate-200 text-slate-800'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}>
                    {accountStatus === 'yes' ? 'High Priority' : accountStatus === 'not_sure' ? 'Worth Checking' : 'Low Concern'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {accountStatus === 'yes'
                    ? 'Shared emails or known passwords allow password reset codes to be requested for other online services.'
                    : 'Review recovery phone numbers to ensure no old contact points can trigger password resets.'}
                </p>
                <button
                  onClick={() => onGoToMapDomain('accounts')}
                  className="text-xs font-semibold text-purple-700 hover:text-purple-900 flex items-center gap-1"
                >
                  <span>Review Accounts Guide</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {/* Category 3: Smart Home & Gadgets */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <Home className="w-4 h-4 text-amber-600" />
                    <span>Connected Home & Cameras</span>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                    homeStatus === 'yes'
                      ? 'bg-amber-100 text-amber-900'
                      : homeStatus === 'not_sure'
                      ? 'bg-slate-200 text-slate-800'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}>
                    {homeStatus === 'yes' ? 'High Priority' : homeStatus === 'not_sure' ? 'Worth Checking' : 'Low Concern'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {homeStatus === 'yes'
                    ? 'Shared video doorbells, smart locks, or security cameras can provide remote viewing and listening capability.'
                    : 'Check smart home member lists to confirm only current residents have administrative access.'}
                </p>
                <button
                  onClick={() => onGoToMapDomain('home')}
                  className="text-xs font-semibold text-amber-800 hover:text-amber-900 flex items-center gap-1"
                >
                  <span>Review Home Guide</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {/* Category 4: Money & Payments */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <CreditCard className="w-4 h-4 text-emerald-600" />
                    <span>Banking & Payments</span>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                    moneyStatus === 'yes'
                      ? 'bg-amber-100 text-amber-900'
                      : moneyStatus === 'not_sure'
                      ? 'bg-slate-200 text-slate-800'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}>
                    {moneyStatus === 'yes' ? 'High Priority' : moneyStatus === 'not_sure' ? 'Worth Checking' : 'Low Concern'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {moneyStatus === 'yes'
                    ? 'Joint banking and shared shopping accounts leave transaction records that reveal physical store locations.'
                    : 'Ensure payment privacy is set to private on apps like Venmo and PayPal.'}
                </p>
                <button
                  onClick={() => onGoToMapDomain('money')}
                  className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 flex items-center gap-1"
                >
                  <span>Review Money Guide</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Action Call to Action */}
          <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onGoToPlan}
              className="w-full sm:w-auto px-7 py-3.5 bg-purple-700 hover:bg-purple-800 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <ListChecks className="w-5 h-5 text-purple-200" />
              <span>Generate My Personalized Safety Plan</span>
              <ArrowRight className="w-4 h-4 text-purple-200" />
            </button>

            <button
              onClick={() => onGoToMapDomain('accounts')}
              className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-semibold rounded-xl border border-slate-300 flex items-center justify-center gap-2 transition-colors"
            >
              <Compass className="w-5 h-5 text-teal-600" />
              <span>Explore Digital Safety Map</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const CurrentIcon = iconMap[currentQ.iconName] || HelpCircle;
  const currentAnswer = answers[currentQ.id];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Progress & Accessibility Top Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-600 mb-2">
          <span>Question {currentIndex + 1} of {QUESTIONS_DATA.length}</span>
          <span className="text-purple-700">{currentQ.categoryTitle}</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-300 rounded-full"
            style={{ width: `${((currentIndex + 1) / QUESTIONS_DATA.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm relative">
        {/* Audio Waveform and Listen Button */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <CurrentIcon className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {currentQ.categoryTitle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <AudioWaveform isPlaying={isSpeaking} />
            <button
              onClick={speakCurrent}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-semibold transition-colors"
              aria-label="Listen to question spoken out loud"
            >
              {isSpeaking ? <VolumeX className="w-4 h-4 text-rose-600" /> : <Volume2 className="w-4 h-4 text-purple-700" />}
              <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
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

        {/* Big Touch-Friendly Buttons: Yes / No / Not Sure */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {/* YES */}
          <button
            onClick={() => handleSelectAnswer('yes')}
            className={`p-5 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all group ${
              currentAnswer === 'yes'
                ? 'border-purple-600 bg-purple-50 text-purple-900 font-bold shadow-xs'
                : 'border-slate-200 hover:border-purple-300 hover:bg-purple-50/40 text-slate-800'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              <CheckCircle className="w-6 h-6" />
            </div>
            <span className="text-lg font-bold">Yes</span>
            <span className="text-xs text-slate-500">Key: [ 1 ]</span>
          </button>

          {/* NO */}
          <button
            onClick={() => handleSelectAnswer('no')}
            className={`p-5 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all group ${
              currentAnswer === 'no'
                ? 'border-teal-600 bg-teal-50 text-teal-900 font-bold shadow-xs'
                : 'border-slate-200 hover:border-teal-300 hover:bg-teal-50/40 text-slate-800'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              <XCircle className="w-6 h-6" />
            </div>
            <span className="text-lg font-bold">No</span>
            <span className="text-xs text-slate-500">Key: [ 2 ]</span>
          </button>

          {/* NOT SURE */}
          <button
            onClick={() => handleSelectAnswer('not_sure')}
            className={`p-5 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all group ${
              currentAnswer === 'not_sure'
                ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold shadow-xs'
                : 'border-slate-200 hover:border-amber-300 hover:bg-amber-50/40 text-slate-800'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center group-hover:scale-110 transition-transform">
              <HelpCircle className="w-6 h-6" />
            </div>
            <span className="text-lg font-bold">Not Sure</span>
            <span className="text-xs text-slate-500">Key: [ 3 ]</span>
          </button>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100 text-sm">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`flex items-center gap-1 px-3 py-2 rounded-lg font-semibold transition-colors ${
              currentIndex === 0
                ? 'text-slate-300 cursor-not-allowed'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <span className="text-xs text-slate-600 italic">
            Pick an option to advance automatically
          </span>

          {currentAnswer && (
            <button
              onClick={() => {
                if (currentIndex < QUESTIONS_DATA.length - 1) {
                  setCurrentIndex(currentIndex + 1);
                } else {
                  setIsCompleted(true);
                }
              }}
              className="flex items-center gap-1 px-4 py-2 rounded-lg bg-purple-700 hover:bg-purple-800 text-white font-semibold shadow-xs"
            >
              <span>{currentIndex < QUESTIONS_DATA.length - 1 ? 'Next' : 'Finish'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
