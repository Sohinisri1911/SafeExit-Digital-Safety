import React, { useState } from 'react';
import { Search, Mic, Camera, Grid, Sparkles, ExternalLink, Globe, Clock, ArrowRight } from 'lucide-react';

export const GoogleDisguise: React.FC = () => {
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [activeResultsQuery, setActiveResultsQuery] = useState('');

  const sampleSearches = [
    'easy healthy dinner recipes for weeknights',
    'how often should you water indoor monstera plants',
    'local weather forecast for this weekend',
    'best walking trails in state parks nearby',
    'how to knit a beginner scarf step by step',
  ];

  const handleSearch = (searchWord: string) => {
    if (!searchWord.trim()) return;
    setActiveResultsQuery(searchWord);
    setHasSearched(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  // If search was executed, show realistic Google Search Results Page
  if (hasSearched) {
    return (
      <div className="min-h-[85vh] bg-white text-slate-900 font-sans">
        {/* Google Results Header */}
        <div className="border-b border-slate-200 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 max-w-3xl">
            <button
              onClick={() => {
                setHasSearched(false);
                setQuery('');
              }}
              className="text-2xl font-bold font-sans tracking-tight shrink-0"
            >
              <span className="text-blue-600">G</span>
              <span className="text-red-500">o</span>
              <span className="text-amber-500">o</span>
              <span className="text-blue-600">g</span>
              <span className="text-green-600">l</span>
              <span className="text-red-500">e</span>
            </button>

            <form onSubmit={handleFormSubmit} className="flex-1">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Google..."
                  className="w-full py-2.5 pl-4 pr-12 rounded-full border border-slate-300 shadow-xs hover:shadow-md focus:shadow-md focus:outline-hidden text-sm text-slate-800"
                />
                <button
                  type="submit"
                  className="absolute right-3 text-blue-600 hover:text-blue-800 p-1"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-xs text-slate-600">
            <span className="w-8 h-8 rounded-full bg-purple-700 text-white font-bold flex items-center justify-center">
              G
            </span>
          </div>
        </div>

        {/* Results Body */}
        <div className="max-w-3xl px-4 sm:px-8 py-4 space-y-6 text-sm">
          <div className="text-xs text-slate-500">
            About 842,000,000 results (0.42 seconds) for &ldquo;{activeResultsQuery}&rdquo;
          </div>

          {/* Result 1 */}
          <div className="space-y-1">
            <div className="text-xs text-slate-600 flex items-center gap-1.5">
              <span>https://www.recipecollection.org &rsaquo; guides</span>
            </div>
            <h3 className="text-lg font-medium text-blue-800 hover:underline cursor-pointer">
              Top 25 Quick & Easy Weeknight Cooking Ideas
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Discover simple, nourishing meals prepared in under 30 minutes with wholesome pantry staples. Step-by-step guides for wholesome dining at home...
            </p>
          </div>

          {/* Result 2 */}
          <div className="space-y-1">
            <div className="text-xs text-slate-600 flex items-center gap-1.5">
              <span>https://www.homegardeningtips.net &rsaquo; indoor</span>
            </div>
            <h3 className="text-lg font-medium text-blue-800 hover:underline cursor-pointer">
              Complete Beginner Care: Light, Soil, and Watering Basics
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Learn the golden rules of indoor home care. Check moisture levels before watering, ensure indirect sunlight, and maintain room temperature...
            </p>
          </div>

          {/* Result 3 */}
          <div className="space-y-1">
            <div className="text-xs text-slate-600 flex items-center gap-1.5">
              <span>https://en.wikipedia.org &rsaquo; wiki &rsaquo; Overview</span>
            </div>
            <h3 className="text-lg font-medium text-blue-800 hover:underline cursor-pointer">
              General Overview and History &bull; Reference Encyclopedia
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              An encyclopedic overview outlining origins, development, seasonal cycles, and community references across modern public collections...
            </p>
          </div>

          {/* External Google Jump Button */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
            <span className="text-xs text-slate-600">
              Want to view live results on the real Google website?
            </span>
            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(activeResultsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs rounded-lg transition-colors"
            >
              <span>Search Google in New Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Google Homepage View
  return (
    <div className="min-h-[85vh] bg-white text-slate-800 font-sans flex flex-col justify-between">
      {/* Google Top Header */}
      <div className="px-6 py-4 flex items-center justify-end gap-4 text-xs text-slate-700">
        <a
          href="https://mail.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Gmail
        </a>
        <a
          href="https://images.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Images
        </a>
        <button className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600" title="Google apps">
          <Grid className="w-4 h-4" />
        </button>
        <span className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-xs">
          G
        </span>
      </div>

      {/* Main Google Search Box */}
      <div className="max-w-2xl w-full mx-auto px-4 text-center space-y-7 -mt-10">
        {/* Authentic Multi-color Logo */}
        <div className="text-6xl sm:text-7xl font-medium tracking-tight font-sans select-none">
          <span className="text-blue-500">G</span>
          <span className="text-red-500">o</span>
          <span className="text-amber-500">o</span>
          <span className="text-blue-500">g</span>
          <span className="text-green-500">l</span>
          <span className="text-red-500">e</span>
        </div>

        {/* Search Input Bar */}
        <form onSubmit={handleFormSubmit} className="relative">
          <div className="relative flex items-center rounded-full border border-slate-200 shadow-xs hover:shadow-md focus-within:shadow-md transition-shadow bg-white px-4 py-3">
            <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Google or type a URL"
              className="w-full text-base text-slate-800 focus:outline-hidden bg-transparent"
            />
            <div className="flex items-center gap-2 text-slate-500 ml-2">
              <button
                type="button"
                className="p-1 hover:text-slate-800"
                title="Search by voice"
                onClick={() => setQuery('how to make homemade vegetable soup')}
              >
                <Mic className="w-4 h-4 text-blue-500" />
              </button>
              <button
                type="button"
                className="p-1 hover:text-slate-800"
                title="Search by image"
                onClick={() => setQuery('garden plant identification')}
              >
                <Camera className="w-4 h-4 text-amber-500" />
              </button>
            </div>
          </div>

          {/* Google Search & Lucky Buttons */}
          <div className="flex items-center justify-center gap-3 pt-6">
            <button
              type="submit"
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-medium rounded-md transition-colors"
            >
              Google Search
            </button>
            <button
              type="button"
              onClick={() => handleSearch('national weather service forecast')}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-medium rounded-md transition-colors"
            >
              I&rsquo;m Feeling Lucky
            </button>
          </div>
        </form>

        {/* Realistic Quick Search Suggestions */}
        <div className="pt-2 text-xs text-slate-500 space-y-2">
          <div className="flex items-center justify-center gap-1 text-[11px] uppercase tracking-wider text-slate-400">
            <Clock className="w-3 h-3" />
            <span>Popular Searches:</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {sampleSearches.map((s, i) => (
              <button
                key={i}
                onClick={() => handleSearch(s)}
                className="px-3 py-1 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Google Footer */}
      <div className="bg-slate-100 border-t border-slate-200 text-xs text-slate-500">
        <div className="px-6 py-3 border-b border-slate-200">
          <span>United States &bull; From your IP address &bull; Update location</span>
        </div>
        <div className="px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="hover:underline cursor-pointer">About</span>
            <span className="hover:underline cursor-pointer">Advertising</span>
            <span className="hover:underline cursor-pointer">Business</span>
            <span className="hover:underline cursor-pointer">How Search works</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:underline cursor-pointer">Privacy</span>
            <span className="hover:underline cursor-pointer">Terms</span>
            <span className="hover:underline cursor-pointer">Settings</span>
          </div>
        </div>
      </div>
    </div>
  );
};
