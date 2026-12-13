/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroLanding } from './components/HeroLanding';
import { SafetyCheck } from './components/SafetyCheck';
import { SafetyMap } from './components/SafetyMap';
import { StepAssistant } from './components/StepAssistant';
import { RiskExplorer } from './components/RiskExplorer';
import { PersonalizedPlan } from './components/PersonalizedPlan';
import { EmergencySupport } from './components/EmergencySupport';
import { PrivacyPulse } from './components/pulse/PrivacyPulse';
import { DisguiseView } from './components/DisguiseView';
import { DesignThinkingModal } from './components/DesignThinkingModal';
import { Footer } from './components/Footer';
import { AccessibilitySettings, AnswerValue, ReviewStatus, SafetyDomain } from './types';
import { speechService } from './services/speech';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [activeGuideDomain, setActiveGuideDomain] = useState<SafetyDomain>('accounts');
  const [isDisguiseActive, setIsDisguiseActive] = useState<boolean>(false);
  const [isDesignThinkingOpen, setIsDesignThinkingOpen] = useState<boolean>(false);

  // In-memory volatile state (Zero persistence for survivor safety threat model)
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [reviewStatuses, setReviewStatuses] = useState<Record<SafetyDomain, ReviewStatus>>({
    accounts: 'not_checked',
    location: 'not_checked',
    devices: 'not_checked',
    cloud: 'not_checked',
    home: 'not_checked',
    money: 'not_checked',
  });

  const [accessibility, setAccessibility] = useState<AccessibilitySettings>({
    textScale: 'md',
    highContrast: false,
    autoNarration: false,
    language: 'en',
  });

  const handleTriggerQuickExit = () => {
    speechService.stop();
    setIsDisguiseActive(true);
  };

  // Global Escape key listener for immediate Quick Exit trigger
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleTriggerQuickExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [accessibility.quickExitAction]);

  // Sync accessibility classes to HTML root
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('text-scale-sm', 'text-scale-md', 'text-scale-lg', 'text-scale-xl', 'high-contrast');
    root.classList.add(`text-scale-${accessibility.textScale}`);
    if (accessibility.highContrast) {
      root.classList.add('high-contrast');
    }
  }, [accessibility.textScale, accessibility.highContrast]);

  const handleUpdateAccessibility = (settings: Partial<AccessibilitySettings>) => {
    setAccessibility((prev) => ({ ...prev, ...settings }));
  };

  const handleResumeFromDisguise = () => {
    setIsDisguiseActive(false);
  };

  const handleWipeAndLeave = () => {
    speechService.stop();
    // Wipe all in-memory volatile state
    setAnswers({});
    setReviewStatuses({
      accounts: 'not_checked',
      location: 'not_checked',
      devices: 'not_checked',
      cloud: 'not_checked',
      home: 'not_checked',
      money: 'not_checked',
    });
    // Redirect immediately to neutral destination
    window.location.href = 'https://www.google.com';
  };

  const handleSetAnswer = (questionId: string, answer: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleResetAnswers = () => {
    setAnswers({});
  };

  const handleSetReviewStatus = (domain: SafetyDomain, status: ReviewStatus) => {
    setReviewStatuses((prev) => ({ ...prev, [domain]: status }));
  };

  const handleLaunchGuide = (domain: SafetyDomain) => {
    setActiveGuideDomain(domain);
    setCurrentTab('assistant');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkReviewed = (domain: SafetyDomain) => {
    setReviewStatuses((prev) => ({ ...prev, [domain]: 'reviewed' }));
  };

  // If disguise screen is active, show the selected disguise mode (Recipe, Google, or Weather)
  if (isDisguiseActive) {
    const initialMode =
      accessibility.quickExitAction === 'google'
        ? 'google'
        : accessibility.quickExitAction === 'weather'
        ? 'weather'
        : 'recipe';

    return (
      <DisguiseView
        initialMode={initialMode}
        onReturn={handleResumeFromDisguise}
        onWipeAndLeave={handleWipeAndLeave}
      />
    );
  }

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-150 ${accessibility.highContrast ? 'bg-white text-black' : 'bg-slate-50 text-slate-800'}`}>
      {/* Top Header with Quick Exit and Accessibility */}
      <Header
        currentTab={currentTab}
        onSelectTab={(tab) => {
          speechService.stop();
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onQuickExit={handleTriggerQuickExit}
        accessibility={accessibility}
        onUpdateAccessibility={handleUpdateAccessibility}
        onOpenDesignThinking={() => setIsDesignThinkingOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <HeroLanding
            onStartSafetyCheck={() => {
              setCurrentTab('check');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPrivacyPulse={() => {
              setCurrentTab('pulse');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToEmergency={() => {
              setCurrentTab('emergency');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onExploreSafetyMap={(domain) => {
              if (domain) {
                handleLaunchGuide(domain);
              } else {
                setCurrentTab('map');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            onOpenRiskExplorer={() => {
              setCurrentTab('explorer');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            autoNarration={accessibility.autoNarration}
          />
        )}

        {currentTab === 'pulse' && (
          <PrivacyPulse
            onGoToQuickCheck={() => {
              setCurrentTab('check');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToSafetyMap={(domain) => {
              if (domain) {
                handleLaunchGuide(domain);
              } else {
                setCurrentTab('map');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            autoNarration={accessibility.autoNarration}
          />
        )}

        {currentTab === 'check' && (
          <SafetyCheck
            answers={answers}
            onSetAnswer={handleSetAnswer}
            onResetAnswers={handleResetAnswers}
            onGoToPlan={() => {
              setCurrentTab('plan');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToMapDomain={(domain) => {
              handleLaunchGuide(domain);
            }}
            autoNarration={accessibility.autoNarration}
          />
        )}

        {currentTab === 'map' && (
          <SafetyMap
            reviewStatuses={reviewStatuses}
            onLaunchGuide={handleLaunchGuide}
            onSetStatus={handleSetReviewStatus}
          />
        )}

        {currentTab === 'assistant' && (
          <StepAssistant
            domain={activeGuideDomain}
            onBackToMap={() => {
              setCurrentTab('map');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onMarkReviewed={handleMarkReviewed}
            autoNarration={accessibility.autoNarration}
          />
        )}

        {currentTab === 'explorer' && (
          <RiskExplorer
            onGoToGuide={(domain) => {
              handleLaunchGuide(domain);
            }}
          />
        )}

        {currentTab === 'plan' && (
          <PersonalizedPlan
            answers={answers}
            onGoToGuide={(domain) => {
              handleLaunchGuide(domain);
            }}
          />
        )}

        {currentTab === 'emergency' && <EmergencySupport />}
      </main>

      {/* Design Thinking Showcase Modal */}
      <DesignThinkingModal
        isOpen={isDesignThinkingOpen}
        onClose={() => setIsDesignThinkingOpen(false)}
      />

      {/* Discreet Footer */}
      <Footer
        onSelectTab={(tab) => {
          speechService.stop();
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onQuickExit={handleTriggerQuickExit}
        onOpenDesignThinking={() => setIsDesignThinkingOpen(true)}
      />
    </div>
  );
}
