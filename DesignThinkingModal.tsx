import React, { useState } from 'react';
import {
  GraduationCap,
  X,
  Heart,
  Target,
  Lightbulb,
  Cpu,
  CheckCircle2,
  BookOpen,
  Users,
  ShieldAlert,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { DESIGN_THINKING_CASE_STUDY } from '../data/safetyData';

interface DesignThinkingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesignThinkingModal: React.FC<DesignThinkingModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState(0);

  if (!isOpen) return null;

  const currentPhase = DESIGN_THINKING_CASE_STUDY.phases[activeTab];

  const phaseIcons = [Heart, Target, Lightbulb, Cpu, CheckCircle2];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full my-auto shadow-2xl border border-purple-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-0.5 rounded-full bg-purple-700/80 text-purple-200 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>B.Tech Cyber Security &bull; Design Thinking</span>
              </span>
              <span className="text-xs text-purple-300">Academic Project Showcase</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              SafeExit Design Thinking Process
            </h2>
            <p className="text-purple-200 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Applying the 5-stage human-centered design framework to domestic digital abuse and post-relationship surveillance for low-literacy users.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close Design Thinking modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 5-Phase Navigation Tabs */}
        <div className="bg-slate-100 border-b border-slate-200 px-4 flex gap-1 overflow-x-auto text-xs font-semibold py-2">
          {DESIGN_THINKING_CASE_STUDY.phases.map((p, idx) => {
            const Icon = phaseIcons[idx];
            const isActive = activeTab === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 shrink-0 transition-all ${
                  isActive
                    ? 'bg-white text-purple-900 shadow-xs border border-purple-200 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-purple-700' : 'text-slate-500'}`} />
                <span>{p.phaseName}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-slate-700 leading-relaxed">
          {/* Phase Title & Objective */}
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-xl font-bold font-serif text-slate-900 mb-1">
              Phase {currentPhase.phaseName}
            </h3>
            <p className="text-slate-600 text-sm">
              <strong>Objective:</strong> {currentPhase.objective}
            </p>
          </div>

          {/* Phase 1: Empathize */}
          {activeTab === 0 && (
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-600" />
                  <span>Key Field Insights from Survivors & Advocates:</span>
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {currentPhase.keyInsights?.map((insight, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-100 text-xs">
                      {insight}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-2">User Personas:</h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  {currentPhase.userPersonas?.map((persona, i) => (
                    <div key={i} className="p-4 rounded-2xl border border-slate-200 bg-slate-50">
                      <div className="font-bold text-slate-900 text-sm mb-1">{persona.name}</div>
                      <div className="text-xs text-slate-600 mb-2">{persona.context}</div>
                      <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-100 text-rose-900 text-[11px]">
                        <strong>Core Barrier:</strong> {persona.barrier}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Phase 2: Define */}
          {activeTab === 1 && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2">
                <div className="text-xs text-purple-300 uppercase font-semibold">Point of View (POV)</div>
                <p className="text-sm text-slate-200 leading-relaxed italic">
                  &ldquo;{currentPhase.pointOfView}&rdquo;
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-2">How Might We (HMW) Statements:</h4>
                <div className="space-y-2.5">
                  {currentPhase.howMightWe?.map((hmw, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-teal-50 border border-teal-100 text-teal-950 text-xs flex items-start gap-2.5">
                      <span className="font-bold text-teal-700">HMW {i + 1}:</span>
                      <span>{hmw}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 text-xs space-y-2">
                <h5 className="font-bold text-slate-900">The Post-Relationship Threat Model:</h5>
                <p className="text-slate-600">
                  Conventional cybersecurity models defend against untrusted external adversaries. SafeExit defends against an adversary who previously had authorized physical and cryptographic access, knowledge of security question answers, and social leverage over the user.
                </p>
              </div>
            </div>
          )}

          {/* Phase 3: Ideate */}
          {activeTab === 2 && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900">Generated Solution Concepts:</h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {currentPhase.generatedConcepts?.map((concept, i) => (
                  <div key={i} className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/50 text-xs space-y-1">
                    <div className="font-bold text-indigo-950">Innovation #{i + 1}</div>
                    <p className="text-slate-700">{concept}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Phase 4: Prototype */}
          {activeTab === 3 && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900">Interactive Prototype Features:</h4>
              <div className="space-y-2.5">
                {currentPhase.featuresBuilt?.map((feat, i) => (
                  <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-medium text-slate-800">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Phase 5: Test & Evaluate */}
          {activeTab === 4 && (
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Usability & Safety Evaluation Criteria:</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {currentPhase.evaluationMetrics?.map((metric, i) => (
                    <div key={i} className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-100 text-xs text-emerald-950">
                      <strong>Metric {i + 1}:</strong> {metric}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-2">Future Research & Capstone Extensions:</h4>
                <div className="space-y-2">
                  {currentPhase.futureWork?.map((work, i) => (
                    <div key={i} className="p-3 bg-purple-50 rounded-xl border border-purple-100 text-xs text-purple-950 flex items-center gap-2">
                      <ArrowRight className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                      <span>{work}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 px-6 sm:px-8 flex items-center justify-between text-xs text-slate-500">
          <span>SafeExit &bull; B.Tech Cyber Security Design Thinking Capstone</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white font-semibold rounded-xl transition-colors"
          >
            Close Showcase
          </button>
        </div>
      </div>
    </div>
  );
};
