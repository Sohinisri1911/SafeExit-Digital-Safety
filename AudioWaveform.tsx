import React from 'react';

interface AudioWaveformProps {
  isPlaying: boolean;
  className?: string;
}

export const AudioWaveform: React.FC<AudioWaveformProps> = ({ isPlaying, className = '' }) => {
  if (!isPlaying) return null;

  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded bg-indigo-50 border border-indigo-200 text-indigo-700 ${className}`} aria-label="Audio speaking active">
      <span className="w-1 h-3 bg-indigo-600 rounded-full animate-pulse" />
      <span className="w-1 h-5 bg-indigo-600 rounded-full animate-pulse [animation-delay:150ms]" />
      <span className="w-1 h-4 bg-indigo-600 rounded-full animate-pulse [animation-delay:300ms]" />
      <span className="w-1 h-6 bg-indigo-600 rounded-full animate-pulse [animation-delay:75ms]" />
      <span className="w-1 h-3 bg-indigo-600 rounded-full animate-pulse [animation-delay:200ms]" />
      <span className="text-xs font-medium ml-1">Speaking</span>
    </div>
  );
};
