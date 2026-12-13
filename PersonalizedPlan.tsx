import React, { useState } from 'react';
import {
  ListChecks,
  CheckCircle2,
  Clock,
  Printer,
  Download,
  AlertTriangle,
  ShieldAlert,
  ArrowRight,
  Info,
  HelpCircle,
  X,
  FileText,
  Lock,
} from 'lucide-react';
import { AnswerValue, PlanItem, SafetyDomain } from '../types';

interface PersonalizedPlanProps {
  answers: Record<string, AnswerValue>;
  onGoToGuide: (domain: SafetyDomain) => void;
}

export const PersonalizedPlan: React.FC<PersonalizedPlanProps> = ({ answers, onGoToGuide }) => {
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [confirmedSafetyWarning, setConfirmedSafetyWarning] = useState(false);

  // Generate personalized plan items based on answers
  const initialPlanItems: PlanItem[] = [
    {
      id: 'plan-recovery',
      domain: 'accounts',
      title: 'Review Account Recovery Contacts',
      actionText: 'Ensure your email and personal accounts use only your own private phone number and backup email.',
      whyItMatters: 'If an ex-partner’s phone is listed as the recovery number, they can reset your passwords at any time.',
      difficulty: 'Easy',
      consequenceWarning: 'Updating recovery numbers typically does NOT alert the old phone number, making this a lower-risk change.',
      alternativeSafeOption: 'If you cannot safely edit settings on your current phone, set up a new email from a library computer.',
      reviewed: false,
    },
    {
      id: 'plan-location',
      domain: 'location',
      title: 'Check Live Location Sharing in Maps',
      actionText: 'Open Google Maps and Apple Find My to verify whether real-time GPS tracking is active.',
      whyItMatters: 'Location sharing broadcasts your physical position and daily schedule.',
      difficulty: 'Careful',
      consequenceWarning: 'Turning off location sharing sends a notification or shows "Location Paused", which may alert the other person.',
      alternativeSafeOption: 'Leave your phone at home or in a safe place when running private errands, rather than abruptly shutting off sharing.',
      reviewed: false,
    },
    {
      id: 'plan-sessions',
      domain: 'devices',
      title: 'Review Signed-In Devices & Sessions',
      actionText: 'Look through device lists in your Google, Apple, or email security tabs for unrecognized hardware.',
      whyItMatters: 'Old tablets or computers at a former shared residence can keep receiving your messages indefinitely.',
      difficulty: 'Moderate',
      consequenceWarning: 'Signing out a device will disconnect the other person the next time they open the app.',
      alternativeSafeOption: 'Before signing out, verify you have access to a safe physical space.',
      reviewed: false,
    },
    {
      id: 'plan-cloud',
      domain: 'cloud',
      title: 'Inspect Shared Cloud Folders & Photos',
      actionText: 'Check Google Drive, iCloud Photos, and Dropbox sharing links for sensitive private documents.',
      whyItMatters: 'Automatic photo sync might send newly taken screenshots and receipts to shared tablets.',
      difficulty: 'Easy',
      consequenceWarning: 'Removing a person from a shared folder prevents them from seeing future documents.',
      alternativeSafeOption: 'Save sensitive legal or health photos inside a private hidden folder or offline.',
      reviewed: false,
    },
    {
      id: 'plan-home',
      domain: 'home',
      title: 'Audit Connected Home & Camera Users',
      actionText: 'Check who is listed as administrator or shared user on video doorbells and indoor security cameras.',
      whyItMatters: 'Smart cameras provide live streaming video and microphone audio from inside the home.',
      difficulty: 'Careful',
      consequenceWarning: 'Removing users from home systems will immediately alert them and disable their camera feed.',
      alternativeSafeOption: 'Physically unplug indoor cameras or cover lenses with a small cloth if you cannot change the account.',
      reviewed: false,
    },
    {
      id: 'plan-bank',
      domain: 'money',
      title: 'Contact Bank Through Verified Official Channels',
      actionText: 'Call the verified phone number printed on the back of your debit card to add a verbal security passphrase.',
      whyItMatters: 'Former partners who know your Social Security number or date of birth might attempt social engineering.',
      difficulty: 'Easy',
      consequenceWarning: 'Bank passphrases protect you from phone impersonation and are completely confidential.',
      alternativeSafeOption: 'Visit a physical branch in person with government ID to discuss setting up an individual account.',
      reviewed: false,
    },
    {
      id: 'plan-trusted',
      domain: 'devices',
      title: 'Use a Trusted External Device for Sensitive Steps',
      actionText: 'Use a public library computer, school computer, or trusted friend’s device for legal and safety research.',
      whyItMatters: 'If your everyday phone has monitoring software or shared family management, all search history may be logged.',
      difficulty: 'Easy',
      consequenceWarning: 'This action is completely silent and leaves no trace on your personal phone.',
      alternativeSafeOption: 'Always log out and use private/incognito mode on public computers.',
      reviewed: false,
    },
  ];

  const [items, setItems] = useState<PlanItem[]>(initialPlanItems);

  const toggleItemReviewed = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, reviewed: !item.reviewed } : item))
    );
  };

  const handlePrintOrDownload = () => {
    if (!confirmedSafetyWarning) {
      setShowPrintModal(true);
    } else {
      window.print();
    }
  };

  const completedCount = items.filter((i) => i.reviewed).length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
          <div>
            <div className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-1">
              Personalized Action Steps
            </div>
            <h1 className="text-3xl font-serif font-bold text-slate-900">
              My Personalized Safety Plan
            </h1>
            <p className="text-slate-600 text-sm mt-1 max-w-xl leading-relaxed">
              A thoughtful checklist tailored to prioritize your personal safety first, moving at your own pace without pressure.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowPrintModal(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print or Save Plan</span>
            </button>
          </div>
        </div>

        {/* Progress Tracker */}
        <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
          <span>{completedCount} of {items.length} items reviewed</span>
          <span className="font-semibold text-purple-700">
            {Math.round((completedCount / items.length) * 100)}% complete
          </span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-purple-600 rounded-full transition-all duration-300"
            style={{ width: `${(completedCount / items.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Safety Alert Reminder */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm leading-relaxed flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong>Safety Rule:</strong> You do not need to check off every item today. Each item has a difficulty indicator. Pay special attention to items marked <em>Careful</em>, as they may alert someone else when changed.
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-4">
        {items.map((item) => {
          return (
            <div
              key={item.id}
              className={`p-6 rounded-3xl border transition-all ${
                item.reviewed
                  ? 'bg-emerald-50/40 border-emerald-200 opacity-90'
                  : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        item.difficulty === 'Easy'
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.difficulty === 'Moderate'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-900 border border-amber-300'
                      }`}
                    >
                      {item.difficulty} Step
                    </span>
                    <span className="text-xs text-slate-500 uppercase font-semibold">
                      {item.domain}
                    </span>
                  </div>

                  <h3 className={`text-lg font-bold ${item.reviewed ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    {item.actionText}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong>Why it matters:</strong> {item.whyItMatters}
                  </p>

                  {/* Consequence Warning */}
                  <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 border border-slate-200 space-y-1">
                    <div className="font-semibold text-slate-900">Consequence to consider:</div>
                    <p>{item.consequenceWarning}</p>
                    <div className="text-teal-800 font-medium pt-1">
                      Safe Alternative: {item.alternativeSafeOption}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-2 shrink-0 pt-2 sm:pt-0">
                  <button
                    onClick={() => toggleItemReviewed(item.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                      item.reviewed
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{item.reviewed ? 'Marked Reviewed' : 'Mark as Reviewed'}</span>
                  </button>

                  <button
                    onClick={() => onGoToGuide(item.domain)}
                    className="text-xs font-semibold text-purple-700 hover:text-purple-900 flex items-center gap-1 pt-1"
                  >
                    <span>View Guided Steps</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Safety Print / Download Warning Modal (Prompt Requirement) */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-amber-200">
            <div className="flex items-center justify-between border-b border-amber-100 pb-3">
              <div className="flex items-center gap-2 font-serif font-bold text-amber-950 text-xl">
                <ShieldAlert className="w-6 h-6 text-amber-600" />
                <span>Physical Safety Warning</span>
              </div>
              <button
                onClick={() => setShowPrintModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
              <div className="p-3.5 bg-rose-50 rounded-xl border border-rose-200 text-rose-950 text-xs font-semibold">
                WARNING: Someone with physical access to your device, browser downloads folder, or home printer may find this document!
              </div>

              <p>
                Before saving or printing this safety checklist, please ask yourself:
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-600">
                <li>Is someone else able to see recent downloads on your phone or laptop?</li>
                <li>Is the printer connected via shared Wi-Fi or located in a shared house?</li>
                <li>Are you in a private, secure location where physical papers will not be discovered?</li>
              </ul>

              <label className="flex items-start gap-2.5 pt-2 text-xs font-semibold text-slate-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={confirmedSafetyWarning}
                  onChange={(e) => setConfirmedSafetyWarning(e.target.checked)}
                  className="mt-0.5 rounded text-purple-600 focus:ring-purple-500"
                />
                <span>I understand the physical safety risks and want to print or save anyway.</span>
              </label>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-2">
              <button
                onClick={() => setShowPrintModal(false)}
                className="w-full sm:w-auto px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl text-xs transition-colors"
              >
                Cancel (Keep Private)
              </button>
              <button
                disabled={!confirmedSafetyWarning}
                onClick={() => {
                  setShowPrintModal(false);
                  window.print();
                }}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                  confirmedSafetyWarning
                    ? 'bg-purple-700 hover:bg-purple-800 text-white shadow-xs'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Printer className="w-4 h-4" />
                <span>Print Safety Plan</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
