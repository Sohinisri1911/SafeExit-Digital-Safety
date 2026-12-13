import React, { useState } from 'react';
import {
  Compass,
  ArrowRight,
  UserX,
  Mail,
  MapPin,
  Cloud,
  Home,
  CreditCard,
  AlertTriangle,
  Eye,
  ShieldCheck,
  Info,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { RISK_EXPLORER_NODES } from '../data/safetyData';
import { RiskNode, SafetyDomain } from '../types';

interface RiskExplorerProps {
  onGoToGuide: (domain: SafetyDomain) => void;
}

export const RiskExplorer: React.FC<RiskExplorerProps> = ({ onGoToGuide }) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(RISK_EXPLORER_NODES[0].id);

  const activeNode = RISK_EXPLORER_NODES.find((n) => n.id === selectedNodeId) || RISK_EXPLORER_NODES[0];

  const categoryIcons: Record<SafetyDomain, React.FC<{ className?: string }>> = {
    accounts: Mail,
    location: MapPin,
    devices: Compass,
    cloud: Cloud,
    home: Home,
    money: CreditCard,
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <div className="max-w-3xl">
          <div className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-1">
            Visual Educational Diagram
          </div>
          <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">
            Digital Access Risk Explorer
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            When a relationship ends, digital access does not automatically disconnect. Explore the visual paths below to see how access flows from a former partner into connected apps and devices.
          </p>
        </div>

        {/* Clear Educational Demarcation */}
        <div className="mt-6 p-4 rounded-xl bg-purple-50 border border-purple-200 text-purple-950 text-xs sm:text-sm leading-relaxed flex items-start gap-3">
          <Info className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" />
          <div>
            <strong>Educational Demonstration:</strong> These visual paths describe <em>possible access vectors</em> common in post-relationship situations. SafeExit does not make claims that your device or accounts are currently compromised without verified technical evidence.
          </div>
        </div>
      </div>

      {/* Main Interactive Diagram & Detail Split */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Flow Diagram Nodes */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider px-2">
            Select an Access Path to Explore:
          </div>

          {RISK_EXPLORER_NODES.map((node) => {
            const isSelected = selectedNodeId === node.id;
            const Icon = categoryIcons[node.category] || Compass;

            return (
              <button
                key={node.id}
                onClick={() => setSelectedNodeId(node.id)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-purple-900 text-white border-purple-950 shadow-md scale-[1.01]'
                    : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200 shadow-2xs'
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
                    <div className={`text-xs font-semibold ${isSelected ? 'text-purple-300' : 'text-purple-700'}`}>
                      {node.connectionLabel}
                    </div>
                    <div className="font-bold text-sm truncate">{node.title}</div>
                  </div>
                </div>

                <ChevronRight
                  className={`w-5 h-5 shrink-0 ${isSelected ? 'text-white' : 'text-slate-400'}`}
                />
              </button>
            );
          })}
        </div>

        {/* Right Column: Detailed Path Inspection */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
          {/* Visual Path Flow Banner */}
          <div className="p-4 bg-slate-900 text-white rounded-2xl">
            <div className="text-xs text-slate-400 uppercase font-semibold mb-2">Visual Pathway</div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold">
              <span className="px-2.5 py-1 bg-slate-800 rounded-lg text-rose-300">
                {activeNode.source}
              </span>
              <ArrowRight className="w-4 h-4 text-purple-400" />
              <span className="px-2.5 py-1 bg-slate-800 rounded-lg text-purple-300">
                {activeNode.connectionLabel.split('→')[0].trim()}
              </span>
              <ArrowRight className="w-4 h-4 text-purple-400" />
              <span className="px-2.5 py-1 bg-purple-700 text-white rounded-lg">
                {activeNode.target}
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">
              {activeNode.title}
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              {activeNode.summary}
            </p>
          </div>

          {/* Section 1: What access might exist */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Eye className="w-4 h-4 text-purple-600" />
              <span>What Access Might Exist</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {activeNode.accessPossible}
            </p>
          </div>

          {/* Section 2: Signs you can review */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Signs You Can Review</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {activeNode.signsToWatch.map((sign, idx) => (
                <li key={idx} className="flex items-start gap-2 bg-amber-50/50 p-2.5 rounded-xl border border-amber-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 shrink-0" />
                  <span className="leading-snug">{sign}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Safer options you can consider */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>Safer Options to Consider</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {activeNode.saferOptions.map((opt, idx) => (
                <li key={idx} className="flex items-start gap-2 bg-teal-50/60 p-2.5 rounded-xl border border-teal-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-2 shrink-0" />
                  <span className="leading-snug">{opt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Alert Notice if present */}
          {activeNode.alertNotice && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-950 text-xs leading-relaxed">
              <strong>Caution:</strong> {activeNode.alertNotice}
            </div>
          )}

          {/* Direct Guide Launch */}
          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={() => onGoToGuide(activeNode.category)}
              className="px-5 py-2.5 bg-purple-700 hover:bg-purple-800 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-xs flex items-center gap-2 transition-colors"
            >
              <span>Follow Step-by-Step Guide for This Area</span>
              <ArrowRight className="w-4 h-4 text-purple-200" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
