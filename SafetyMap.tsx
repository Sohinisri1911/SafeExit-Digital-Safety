import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Smartphone,
  Cloud,
  Home,
  CreditCard,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  HelpCircle,
  Info,
  Shield,
  Filter,
} from 'lucide-react';
import { SafetyDomain, ReviewStatus } from '../types';
import { DOMAIN_GUIDES } from '../data/safetyData';

interface SafetyMapProps {
  reviewStatuses: Record<SafetyDomain, ReviewStatus>;
  onLaunchGuide: (domain: SafetyDomain) => void;
  onSetStatus: (domain: SafetyDomain, status: ReviewStatus) => void;
}

export const SafetyMap: React.FC<SafetyMapProps> = ({
  reviewStatuses,
  onLaunchGuide,
  onSetStatus,
}) => {
  const [filter, setFilter] = useState<'all' | 'not_checked' | 'needs_review' | 'reviewed'>('all');

  const domainList: Array<{
    domain: SafetyDomain;
    title: string;
    explanation: string;
    icon: React.FC<{ className?: string }>;
    accentColor: string;
    cardBorder: string;
  }> = [
    {
      domain: 'accounts',
      title: '1. My Accounts',
      explanation: 'Email, social media, saved passwords, and account recovery methods.',
      icon: Mail,
      accentColor: 'text-purple-700 bg-purple-100',
      cardBorder: 'hover:border-purple-300',
    },
    {
      domain: 'location',
      title: '2. My Location',
      explanation: 'Location sharing, maps, navigation apps, and family-sharing services.',
      icon: MapPin,
      accentColor: 'text-teal-700 bg-teal-100',
      cardBorder: 'hover:border-teal-300',
    },
    {
      domain: 'devices',
      title: '3. My Devices',
      explanation: 'Phones, laptops, tablets, smartwatches, and logged-in sessions.',
      icon: Smartphone,
      accentColor: 'text-blue-700 bg-blue-100',
      cardBorder: 'hover:border-blue-300',
    },
    {
      domain: 'cloud',
      title: '4. My Cloud',
      explanation: 'Photos, backups, shared documents, and cloud storage accounts.',
      icon: Cloud,
      accentColor: 'text-indigo-700 bg-indigo-100',
      cardBorder: 'hover:border-indigo-300',
    },
    {
      domain: 'home',
      title: '5. My Connected Home',
      explanation: 'Smart cameras, video doorbells, speakers, locks, and home Wi-Fi.',
      icon: Home,
      accentColor: 'text-amber-800 bg-amber-100',
      cardBorder: 'hover:border-amber-300',
    },
    {
      domain: 'money',
      title: '6. My Money',
      explanation: 'Banking, payment apps, digital wallets, and financial account access.',
      icon: CreditCard,
      accentColor: 'text-emerald-800 bg-emerald-100',
      cardBorder: 'hover:border-emerald-300',
    },
  ];

  const reviewedCount = Object.values(reviewStatuses).filter((s) => s === 'reviewed').length;
  const needsReviewCount = Object.values(reviewStatuses).filter((s) => s === 'needs_review').length;
  const notCheckedCount = Object.values(reviewStatuses).filter((s) => s === 'not_checked').length;

  const filteredDomains = domainList.filter((item) => {
    if (filter === 'all') return true;
    return reviewStatuses[item.domain] === filter;
  });

  const getStatusBadge = (domain: SafetyDomain) => {
    const status = reviewStatuses[domain] || 'not_checked';
    switch (status) {
      case 'reviewed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Reviewed by you</span>
          </span>
        );
      case 'needs_review':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-200">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Needs review</span>
          </span>
        );
      case 'not_checked':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>Not checked</span>
          </span>
        );
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
          <div>
            <div className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-1">
              Personal Security Overview
            </div>
            <h1 className="text-3xl font-serif font-bold text-slate-900">
              Digital Safety Map
            </h1>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl leading-relaxed">
              Explore the six main areas where a former partner might still have access. Review them one by one at your own speed.
            </p>
          </div>

          {/* User Review Progress Stats */}
          <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
            <div className="text-center px-3 border-r border-slate-200">
              <div className="font-bold text-slate-900 text-base">{reviewedCount} / 6</div>
              <div className="text-slate-500">Reviewed</div>
            </div>
            <div className="text-center px-3 border-r border-slate-200">
              <div className="font-bold text-amber-700 text-base">{needsReviewCount}</div>
              <div className="text-slate-500">Needs Review</div>
            </div>
            <div className="text-center px-3">
              <div className="font-bold text-slate-700 text-base">{notCheckedCount}</div>
              <div className="text-slate-500">Not Checked</div>
            </div>
          </div>
        </div>

        {/* Disclaimer about status indicators */}
        <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-100 text-purple-950 text-xs leading-relaxed flex items-center gap-2.5">
          <Info className="w-4 h-4 text-purple-700 shrink-0" />
          <span>
            <strong>User-Verified Status:</strong> Status labels reflect your own checklist reviews during this session. SafeExit does not perform automatic network scans or intrusive background inspections.
          </span>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-100 overflow-x-auto text-xs">
          <span className="font-semibold text-slate-500 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </span>
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              filter === 'all' ? 'bg-purple-700 text-white font-semibold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Areas (6)
          </button>
          <button
            onClick={() => setFilter('not_checked')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              filter === 'not_checked' ? 'bg-purple-700 text-white font-semibold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Not Checked ({notCheckedCount})
          </button>
          <button
            onClick={() => setFilter('needs_review')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              filter === 'needs_review' ? 'bg-purple-700 text-white font-semibold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Needs Review ({needsReviewCount})
          </button>
          <button
            onClick={() => setFilter('reviewed')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              filter === 'reviewed' ? 'bg-purple-700 text-white font-semibold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Reviewed by You ({reviewedCount})
          </button>
        </div>
      </div>

      {/* 6 Interactive Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDomains.map((card) => {
          const Icon = card.icon;
          const status = reviewStatuses[card.domain];

          return (
            <div
              key={card.domain}
              className={`bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs ${card.cardBorder} transition-all flex flex-col justify-between`}
            >
              <div>
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${card.accentColor}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>{getStatusBadge(card.domain)}</div>
                </div>

                {/* Title & Explanation */}
                <h2 className="text-xl font-serif font-bold text-slate-900 mb-2">
                  {card.title}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {card.explanation}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-4 border-t border-slate-100">
                <button
                  onClick={() => onLaunchGuide(card.domain)}
                  className="w-full py-3 px-4 bg-purple-700 hover:bg-purple-800 text-white font-semibold rounded-xl text-sm shadow-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Check This Area</span>
                  <ArrowRight className="w-4 h-4 text-purple-200" />
                </button>

                {/* Quick Status Toggle Button */}
                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="text-slate-600">Quick status:</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onSetStatus(card.domain, 'needs_review')}
                      className={`px-2 py-0.5 rounded text-[11px] font-medium border transition-colors ${
                        status === 'needs_review'
                          ? 'bg-amber-100 text-amber-900 border-amber-300'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                      title="Flag as needing review"
                    >
                      Needs Review
                    </button>
                    <button
                      onClick={() => onSetStatus(card.domain, 'reviewed')}
                      className={`px-2 py-0.5 rounded text-[11px] font-medium border transition-colors ${
                        status === 'reviewed'
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                      title="Mark as reviewed by you"
                    >
                      Reviewed
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
