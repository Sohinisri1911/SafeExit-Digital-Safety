import React, { useState } from 'react';
import {
  ChefHat,
  Clock,
  Users,
  Check,
  ExternalLink,
  ArrowLeft,
  Trash2,
  Heart,
  CloudSun,
  Search,
  BookOpen,
} from 'lucide-react';
import { GoogleDisguise } from './disguise/GoogleDisguise';
import { WeatherDisguise } from './disguise/WeatherDisguise';

type DisguiseMode = 'recipe' | 'google' | 'weather';

interface DisguiseViewProps {
  onReturn: () => void;
  onWipeAndLeave: () => void;
  initialMode?: DisguiseMode;
}

export const DisguiseView: React.FC<DisguiseViewProps> = ({
  onReturn,
  onWipeAndLeave,
  initialMode = 'recipe',
}) => {
  const [mode, setMode] = useState<DisguiseMode>(initialMode);

  // Recipe State
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [servings, setServings] = useState(4);

  const ingredients = [
    '1 whole organic chicken (about 3.5 to 4 lbs), cut into pieces',
    '3 large yellow carrots, sliced into 1/2-inch thick coins',
    '3 stalks crisp celery, diced into bite-sized pieces',
    '1 large yellow onion, peeled and finely chopped',
    '4 cloves garlic, smashed and peeled',
    '8 cups low-sodium chicken bone broth or filtered water',
    '2 sprigs fresh rosemary & 4 sprigs fresh thyme',
    '1 bay leaf & fresh flat-leaf parsley for garnish',
    '2 teaspoons kosher salt & 1 teaspoon freshly ground black pepper',
    '8 oz wide egg noodles (optional, add in last 10 minutes)',
  ];

  const steps = [
    'In a large 6-quart Dutch oven, place chicken pieces, chopped onion, smashed garlic cloves, and bay leaf. Pour in chicken broth until fully submerged.',
    'Bring mixture to a rolling boil over medium-high heat. Skim any foam from the surface using a shallow ladle.',
    'Reduce heat to low, partially cover with lid, and gently simmer for 45 minutes until chicken is tender and cooked through.',
    'Carefully transfer cooked chicken to a cutting board. Shred the meat with two forks, discarding skin and bones.',
    'Add sliced carrots and celery to the broth. Simmer for 12-15 minutes until tender-crisp.',
    'Stir in shredded chicken and egg noodles (if using). Cook for 8 more minutes until noodles are al dente. Season with fresh herbs, salt, and cracked pepper.',
  ];

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans">
      {/* Discreet Multi-Mode Disguise Control Bar */}
      <header className="bg-stone-200/95 border-b border-stone-300 px-3 sm:px-6 py-2 text-xs flex flex-wrap items-center justify-between gap-3 text-stone-700 shadow-2xs">
        {/* Disguise Mode Switcher */}
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="font-semibold text-stone-900 hidden sm:inline">Disguise View:</span>
          
          <button
            onClick={() => setMode('recipe')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors ${
              mode === 'recipe'
                ? 'bg-amber-600 text-white shadow-2xs'
                : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-300'
            }`}
          >
            <ChefHat className="w-3.5 h-3.5" />
            <span>Recipe</span>
          </button>

          <button
            onClick={() => setMode('google')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors ${
              mode === 'google'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-300'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Google</span>
          </button>

          <button
            onClick={() => setMode('weather')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors ${
              mode === 'weather'
                ? 'bg-sky-600 text-white shadow-2xs'
                : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-300'
            }`}
          >
            <CloudSun className="w-3.5 h-3.5" />
            <span>Weather</span>
          </button>
        </div>

        {/* Action Controls & External Jumps */}
        <div className="flex items-center gap-2">
          {/* External links */}
          <a
            href="https://www.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-stone-100 text-blue-700 border border-stone-300 rounded font-medium transition-colors"
            title="Open real Google in external tab"
          >
            <ExternalLink className="w-3 h-3" />
            <span>Real Google</span>
          </a>

          <a
            href="https://weather.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-stone-100 text-sky-700 border border-stone-300 rounded font-medium transition-colors"
            title="Open real Weather in external tab"
          >
            <ExternalLink className="w-3 h-3" />
            <span>Real Weather</span>
          </a>

          <button
            onClick={onReturn}
            className="flex items-center gap-1.5 px-3 py-1 bg-white hover:bg-stone-100 text-stone-800 font-medium rounded border border-stone-300 transition-colors shadow-2xs"
            title="Return to SafeExit application"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Resume Work</span>
          </button>

          <button
            onClick={onWipeAndLeave}
            className="flex items-center gap-1.5 px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded transition-colors shadow-2xs"
            title="Wipe volatile session memory and exit to Google"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Wipe & Leave</span>
          </button>
        </div>
      </header>

      {/* Render Selected Disguise Mode */}
      {mode === 'google' && <GoogleDisguise />}

      {mode === 'weather' && <WeatherDisguise />}

      {mode === 'recipe' && (
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow-xs border border-stone-200 overflow-hidden p-6 sm:p-10">
            {/* Header */}
            <div className="border-b border-stone-200 pb-6 mb-8">
              <div className="flex items-center gap-2 text-amber-700 text-sm font-semibold tracking-wide uppercase mb-2">
                <ChefHat className="w-4 h-4" />
                <span>Comfort Classics &bull; Soups & Stews</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mb-4">
                Grandma’s Classic Herb & Chicken Broth Soup
              </h1>
              <p className="text-stone-600 text-base leading-relaxed mb-6">
                A heartwarming, restorative slow-simmered chicken soup infused with fresh rosemary, thyme, sweet carrots, and tender egg noodles. Perfect for cozy evenings and gentle restoration.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-stone-50 rounded-lg text-sm border border-stone-100">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-amber-600" />
                  <div>
                    <div className="text-stone-400 text-xs uppercase">Prep Time</div>
                    <div className="font-semibold text-stone-800">15 mins</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-amber-600" />
                  <div>
                    <div className="text-stone-400 text-xs uppercase">Cook Time</div>
                    <div className="font-semibold text-stone-800">55 mins</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-amber-600" />
                  <div>
                    <div className="text-stone-400 text-xs uppercase">Yield</div>
                    <div className="font-semibold text-stone-800">{servings} servings</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                  <div>
                    <div className="text-stone-400 text-xs uppercase">Rating</div>
                    <div className="font-semibold text-stone-800">4.9 / 5 (382)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Ingredients Column */}
              <div className="md:col-span-1">
                <div className="sticky top-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold font-serif text-stone-900">Ingredients</h2>
                    <div className="flex items-center gap-1 text-xs text-stone-500">
                      <button
                        onClick={() => setServings((s) => Math.max(2, s - 2))}
                        className="w-6 h-6 rounded bg-stone-100 hover:bg-stone-200 flex items-center justify-center font-bold"
                      >
                        -
                      </button>
                      <span className="px-1.5">{servings}p</span>
                      <button
                        onClick={() => setServings((s) => Math.min(12, s + 2))}
                        className="w-6 h-6 rounded bg-stone-100 hover:bg-stone-200 flex items-center justify-center font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-stone-500 mb-3">Check off ingredients as you prep:</p>

                  <ul className="space-y-2.5 text-sm">
                    {ingredients.map((item, idx) => {
                      const isChecked = !!checkedIngredients[idx];
                      return (
                        <li key={idx}>
                          <button
                            type="button"
                            onClick={() => toggleIngredient(idx)}
                            className={`w-full text-left flex items-start gap-2.5 p-2 rounded transition-colors ${
                              isChecked ? 'bg-emerald-50/60 text-stone-400 line-through' : 'hover:bg-stone-50 text-stone-700'
                            }`}
                          >
                            <div
                              className={`w-4 h-4 mt-0.5 rounded border flex items-center justify-center shrink-0 ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                            <span className="leading-snug">{item}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-6 pt-6 border-t border-stone-200 text-xs text-stone-500 space-y-1">
                    <div><strong>Chef’s Secret:</strong> Adding fresh lemon juice right at the end brightens the flavor.</div>
                  </div>
                </div>
              </div>

              {/* Preparation Steps Column */}
              <div className="md:col-span-2">
                <h2 className="text-xl font-bold font-serif text-stone-900 mb-4">Cooking Directions</h2>
                <div className="space-y-6">
                  {steps.map((instruction, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center shrink-0 text-sm">
                        {idx + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-stone-800 text-base mb-1">
                          {idx === 0 && 'Assemble & Simmer Broth'}
                          {idx === 1 && 'Skim and Clarify'}
                          {idx === 2 && 'Slow Simmer Chicken'}
                          {idx === 3 && 'Shred the Poultry'}
                          {idx === 4 && 'Cook the Vegetables'}
                          {idx === 5 && 'Finish with Herbs and Noodles'}
                        </h3>
                        <p className="text-stone-600 text-sm leading-relaxed">{instruction}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Nutrition Card */}
                <div className="mt-8 p-5 bg-amber-50/50 rounded-lg border border-amber-200/60 text-stone-700 text-xs">
                  <h4 className="font-semibold text-stone-900 uppercase tracking-wider mb-2">Nutritional Information per serving</h4>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="p-2 bg-white rounded border border-amber-100">
                      <span className="block font-bold text-stone-900 text-sm">310</span>
                      <span className="text-stone-500">Calories</span>
                    </div>
                    <div className="p-2 bg-white rounded border border-amber-100">
                      <span className="block font-bold text-stone-900 text-sm">34g</span>
                      <span className="text-stone-500">Protein</span>
                    </div>
                    <div className="p-2 bg-white rounded border border-amber-100">
                      <span className="block font-bold text-stone-900 text-sm">8g</span>
                      <span className="text-stone-500">Total Fat</span>
                    </div>
                    <div className="p-2 bg-white rounded border border-amber-100">
                      <span className="block font-bold text-stone-900 text-sm">22g</span>
                      <span className="text-stone-500">Carbs</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};
