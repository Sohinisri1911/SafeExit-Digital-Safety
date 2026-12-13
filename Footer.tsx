import React from 'react';
import { ShieldCheck, HeartHandshake, Lock, GraduationCap, AlertOctagon, Heart } from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: string) => void;
  onQuickExit: () => void;
  onOpenDesignThinking: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTab,
  onQuickExit,
  onOpenDesignThinking,
}) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Brand & Identity */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold font-serif text-white tracking-tight">SafeExit</span>
            </div>
            <p className="text-xs text-purple-300 font-semibold tracking-wide uppercase">
              “Your digital life. Your control. Your safety.”
            </p>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              SafeExit is an empathetic, human-centered digital safety platform created to help people detect, understand, and safely remediate surveillance and shared account access by former partners without requiring advanced technical literacy.
            </p>
            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={onQuickExit}
                className="px-3 py-1.5 bg-rose-600/90 hover:bg-rose-600 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <AlertOctagon className="w-3.5 h-3.5" />
                <span>Quick Exit (Esc)</span>
              </button>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider">Explore SafeExit</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onSelectTab('pulse')}
                  className="hover:text-purple-300 transition-colors flex items-center gap-1.5 text-teal-300 font-medium"
                >
                  <span>SafeExit Privacy Pulse (Prevention)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('check')}
                  className="hover:text-purple-300 transition-colors"
                >
                  Quick Safety Check (7 Questions)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('map')}
                  className="hover:text-purple-300 transition-colors"
                >
                  Digital Safety Map (6 Areas)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('explorer')}
                  className="hover:text-purple-300 transition-colors"
                >
                  Digital Access Risk Explorer
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('plan')}
                  className="hover:text-purple-300 transition-colors"
                >
                  Personalized Safety Plan
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('emergency')}
                  className="hover:text-rose-400 transition-colors flex items-center gap-1 text-rose-300"
                >
                  <HeartHandshake className="w-3.5 h-3.5" />
                  <span>Emergency Crisis Helplines</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Academic & Privacy Notice */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider">Design & Ethics</h4>
            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/80 space-y-1.5">
              <div className="flex items-center gap-1.5 text-purple-300 font-semibold">
                <GraduationCap className="w-4 h-4" />
                <span>B.Tech Cyber Security</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Capstone Project &bull; Design Thinking Curriculum &bull; Human-Centered Security
              </p>
              <button
                onClick={onOpenDesignThinking}
                className="text-[11px] text-teal-300 hover:text-teal-200 underline font-semibold block pt-1"
              >
                Inspect 5-Stage Case Study &rarr;
              </button>
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
              <Lock className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span>Zero-Storage &bull; No cookies &bull; No trackers</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} SafeExit Project. Built with dignity and empathy for survivor privacy.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Educational Self-Check Platform</span>
            <span>&bull;</span>
            <span className="text-slate-400">Not a Forensic Tool</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
