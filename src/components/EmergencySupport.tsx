import React, { useState } from 'react';
import {
  HeartHandshake,
  PhoneCall,
  ShieldAlert,
  Smartphone,
  ExternalLink,
  AlertTriangle,
  Globe,
  Info,
  CheckCircle2,
  Lock,
  Compass,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { EMERGENCY_RESOURCES } from '../data/safetyData';
import { EmergencyResource } from '../types';

export const EmergencySupport: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [expandedPathway, setExpandedPathway] = useState<string | null>('path-monitor');

  const pathways = [
    {
      id: 'path-monitor',
      title: '“I think someone is monitoring my device.”',
      guidance:
        'If you suspect your phone, laptop, or tablet is being monitored by stalkerware or shared management:',
      keyPoints: [
        'Do not immediately search for spyware removal tools on that device—the searches may be recorded in spyware logs.',
        'Use a safer external device: a computer at a public library, your workplace, a community center, or a trusted friend’s phone.',
        'Avoid making abrupt changes on the monitored device (such as suddenly turning off location sharing or uninstalling apps), as this can alert the person monitoring you.',
        'Keep the device charged and active for everyday ordinary tasks (like weather or music) while using your secondary safe device for private safety planning.',
      ],
      safeAction: 'Borrow a friend’s phone or visit a library to contact support advocates confidentially.',
    },
    {
      id: 'path-passwords',
      title: '“I cannot safely change my passwords.”',
      guidance:
        'If changing your password could provoke anger, accusations, or physical danger:',
      keyPoints: [
        'You do not have to change your password immediately. Your physical safety is much more important than clean account settings.',
        'Stop sending private messages, looking up legal help, or storing sensitive photos in that account.',
        'Create a brand-new email account using a completely different provider on a safe computer, and use that new address for all future safety contacts.',
        'Do not add the former partner’s phone number or old address as a recovery contact on the new account.',
      ],
      safeAction: 'Leave the old account running as a decoy while keeping private conversations on a separate channel.',
    },
    {
      id: 'path-accounts',
      title: '“I need help with my accounts.”',
      guidance:
        'If you feel overwhelmed by complicated technical settings or don’t know where to start:',
      keyPoints: [
        'You do not have to solve everything in one day. Focus on one small step at a time.',
        'Reach out to a digital safety advocate (such as the Tech Safety Project or Chayn) who specializes in walking survivors through settings.',
        'Ask a trusted friend, family member, or local domestic violence counselor to sit with you while you review settings.',
        'Document unfamiliar activity by taking photos of screens with an external camera if you may need legal evidence later.',
      ],
      safeAction: 'Connect with a certified digital safety advocate for confidential one-on-one assistance.',
    },
    {
      id: 'path-urgent',
      title: '“I need urgent personal safety support.”',
      guidance:
        'If you are in immediate danger or fear for your physical safety right now:',
      keyPoints: [
        'Call your local emergency number (such as 911, 999, 000, 112) immediately from a safe location.',
        'If you cannot speak out loud, many emergency services support texting 911 (in the US) or silent emergency calling.',
        'Reach out to a 24/7 confidential domestic violence helpline listed below for emergency shelter, safety planning, and legal protection.',
      ],
      safeAction: 'Contact official emergency authorities or 24/7 hotlines immediately.',
    },
  ];

  const countries = ['All', 'United States', 'United Kingdom', 'Australia', 'Canada', 'India', 'International'];

  const filteredResources = EMERGENCY_RESOURCES.filter((res) => {
    if (selectedCountry === 'All') return true;
    return res.country === selectedCountry;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-semibold mb-3">
            <HeartHandshake className="w-4 h-4" />
            <span>Discreet & Confidential Support</span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">
            Help & Emergency Support
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Nonjudgmental guidance for moments when digital security intersects with real-world personal safety.
          </p>
        </div>

        {/* Golden Rule of Technology Safety */}
        <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm leading-relaxed flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Core Safety Rule:</strong> Deleting apps, changing passwords, disabling location sharing, or removing devices can trigger automatic alerts that notify the other person. If you believe you are in danger, please prioritize physical safety over technical cleanup.
          </div>
        </div>
      </div>

      {/* 4 Main Guidance Pathways */}
      <div className="space-y-4">
        <h2 className="text-xl font-serif font-bold text-slate-900">
          What is your situation right now?
        </h2>

        <div className="space-y-3">
          {pathways.map((path) => {
            const isExpanded = expandedPathway === path.id;

            return (
              <div
                key={path.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs transition-all"
              >
                <button
                  onClick={() => setExpandedPathway(isExpanded ? null : path.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-base sm:text-lg text-slate-900">
                      {path.title}
                    </span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-5 pb-6 pt-2 border-t border-slate-100 space-y-4 text-sm text-slate-700 animate-fadeIn">
                    <p className="font-medium text-slate-800">{path.guidance}</p>

                    <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div className="font-semibold text-slate-900 text-xs uppercase tracking-wider">
                        Key Recommendations:
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm">
                        {path.keyPoints.map((pt, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-2 shrink-0" />
                            <span className="leading-relaxed">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3 bg-teal-50 rounded-xl border border-teal-100 text-teal-950 text-xs font-semibold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>{path.safeAction}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Verified Helplines Directory */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-serif font-bold text-slate-900">
              Verified Crisis & Digital Safety Resources
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Direct contact information for authenticated non-profit organizations and helplines.
            </p>
          </div>

          {/* Country Selector */}
          <div className="flex items-center gap-2 text-xs">
            <Globe className="w-4 h-4 text-slate-500" />
            <span className="font-semibold text-slate-600">Country:</span>
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-medium text-slate-800 focus:outline-hidden focus:border-purple-600"
            >
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
                  <span>{res.country}</span>
                  <span className="text-teal-700">{res.availability}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-1">
                  {res.organization}
                </h3>
                <div className="text-xs font-semibold text-purple-700 mb-2">
                  {res.service}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {res.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2">
                <div className="font-mono text-sm font-bold text-slate-900">
                  {res.contact}
                </div>
                <a
                  href={res.verifiedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:text-purple-900"
                >
                  <span>Website</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
