import React, { useState, useEffect } from 'react';
import {
  Cloud,
  CloudSun,
  Sun,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Wind,
  Droplets,
  Search,
  MapPin,
  RefreshCw,
  Compass,
  Thermometer,
  Eye,
  Umbrella,
} from 'lucide-react';

interface City {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

const POPULAR_CITIES: City[] = [
  { name: 'New York', country: 'United States', lat: 40.7128, lon: -74.006 },
  { name: 'Los Angeles', country: 'United States', lat: 34.0522, lon: -118.2437 },
  { name: 'Chicago', country: 'United States', lat: 41.8781, lon: -87.6298 },
  { name: 'London', country: 'United Kingdom', lat: 51.5074, lon: -0.1278 },
  { name: 'Miami', country: 'United States', lat: 25.7617, lon: -80.1918 },
  { name: 'Seattle', country: 'United States', lat: 47.6062, lon: -122.3321 },
  { name: 'Toronto', country: 'Canada', lat: 43.6532, lon: -79.3832 },
];

export const WeatherDisguise: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<City>(POPULAR_CITIES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [tempUnit, setTempUnit] = useState<'F' | 'C'>('F');
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState<{
    temperature: number;
    humidity: number;
    windSpeed: number;
    weatherCode: number;
    daily: Array<{
      date: string;
      maxTemp: number;
      minTemp: number;
      weatherCode: number;
    }>;
  } | null>(null);

  const fetchWeather = async (city: City) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
      );
      if (res.ok) {
        const data = await res.json();
        const dailyItems = (data.daily?.time || []).slice(0, 7).map((d: string, i: number) => ({
          date: d,
          maxTemp: data.daily?.temperature_2m_max?.[i] ?? 20,
          minTemp: data.daily?.temperature_2m_min?.[i] ?? 12,
          weatherCode: data.daily?.weather_code?.[i] ?? 0,
        }));

        setWeatherData({
          temperature: data.current?.temperature_2m ?? 20,
          humidity: data.current?.relative_humidity_2m ?? 60,
          windSpeed: data.current?.wind_speed_10m ?? 12,
          weatherCode: data.current?.weather_code ?? 0,
          daily: dailyItems,
        });
      }
    } catch (e) {
      console.warn('Weather fetch fallback active', e);
      // Fallback realistic data
      setWeatherData({
        temperature: 21,
        humidity: 58,
        windSpeed: 14,
        weatherCode: 2,
        daily: [
          { date: 'Today', maxTemp: 22, minTemp: 14, weatherCode: 1 },
          { date: 'Tue', maxTemp: 23, minTemp: 15, weatherCode: 2 },
          { date: 'Wed', maxTemp: 20, minTemp: 13, weatherCode: 61 },
          { date: 'Thu', maxTemp: 21, minTemp: 14, weatherCode: 3 },
          { date: 'Fri', maxTemp: 24, minTemp: 16, weatherCode: 0 },
          { date: 'Sat', maxTemp: 25, minTemp: 17, weatherCode: 1 },
          { date: 'Sun', maxTemp: 22, minTemp: 15, weatherCode: 2 },
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(selectedCity);
  }, [selectedCity]);

  const convertTemp = (celsius: number) => {
    if (tempUnit === 'F') {
      return Math.round((celsius * 9) / 5 + 32);
    }
    return Math.round(celsius);
  };

  const getWeatherIcon = (code: number, className = 'w-8 h-8') => {
    if (code === 0) return <Sun className={`${className} text-amber-400`} />;
    if (code <= 3) return <CloudSun className={`${className} text-sky-400`} />;
    if (code >= 51 && code <= 67) return <CloudRain className={`${className} text-blue-400`} />;
    if (code >= 71 && code <= 77) return <CloudSnow className={`${className} text-cyan-200`} />;
    if (code >= 95) return <CloudLightning className={`${className} text-amber-300`} />;
    return <Cloud className={`${className} text-slate-300`} />;
  };

  const getWeatherDescription = (code: number) => {
    if (code === 0) return 'Clear Skies';
    if (code === 1) return 'Mainly Clear';
    if (code === 2) return 'Partly Cloudy';
    if (code === 3) return 'Overcast';
    if (code >= 51 && code <= 55) return 'Light Drizzle';
    if (code >= 61 && code <= 65) return 'Rain Showers';
    if (code >= 71) return 'Light Snow';
    if (code >= 95) return 'Thunderstorm';
    return 'Partly Cloudy';
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const match = POPULAR_CITIES.find(
      (c) => c.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (match) {
      setSelectedCity(match);
      setSearchQuery('');
    } else {
      setSelectedCity({
        name: searchQuery,
        country: 'Global',
        lat: 38.9072,
        lon: -77.0369,
      });
      setSearchQuery('');
    }
  };

  return (
    <div className="min-h-[85vh] bg-gradient-to-b from-sky-900 via-slate-900 to-indigo-950 text-white p-4 sm:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Weather Top Navigation & City Picker */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15">
          <div className="flex items-center gap-2">
            <CloudSun className="w-6 h-6 text-sky-300" />
            <span className="font-bold text-lg tracking-tight">WeatherChannel Live</span>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-white/50 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city (e.g. Chicago)..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder-white/50 focus:outline-hidden focus:bg-white/20"
              />
            </div>
            <button
              type="submit"
              className="px-3 py-1.5 bg-sky-500 hover:bg-sky-600 rounded-xl text-xs font-semibold text-white shadow-xs shrink-0"
            >
              Search
            </button>
          </form>

          {/* Unit Switcher */}
          <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl text-xs font-bold shrink-0">
            <button
              onClick={() => setTempUnit('F')}
              className={`px-2 py-0.5 rounded-lg ${tempUnit === 'F' ? 'bg-sky-500 text-white' : 'text-white/60 hover:text-white'}`}
            >
              &deg;F
            </button>
            <button
              onClick={() => setTempUnit('C')}
              className={`px-2 py-0.5 rounded-lg ${tempUnit === 'C' ? 'bg-sky-500 text-white' : 'text-white/60 hover:text-white'}`}
            >
              &deg;C
            </button>
          </div>
        </div>

        {/* Popular City Pills */}
        <div className="flex items-center gap-2 overflow-x-auto text-xs pb-1 scrollbar-none">
          <span className="text-white/60 shrink-0 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>Locations:</span>
          </span>
          {POPULAR_CITIES.map((city) => (
            <button
              key={city.name}
              onClick={() => setSelectedCity(city)}
              className={`px-3 py-1 rounded-full shrink-0 transition-colors ${
                selectedCity.name === city.name
                  ? 'bg-white text-slate-900 font-bold shadow-xs'
                  : 'bg-white/10 hover:bg-white/20 text-white/90'
              }`}
            >
              {city.name}
            </button>
          ))}
        </div>

        {/* Main Current Weather Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/15 shadow-xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sky-300 text-sm font-semibold">
                <MapPin className="w-4 h-4" />
                <span>
                  {selectedCity.name}, {selectedCity.country}
                </span>
                {loading && <RefreshCw className="w-3.5 h-3.5 animate-spin ml-2 text-white/60" />}
              </div>

              <div className="flex items-baseline gap-4">
                <div className="text-6xl sm:text-7xl font-bold tracking-tight">
                  {weatherData ? convertTemp(weatherData.temperature) : '--'}
                  &deg;{tempUnit}
                </div>
                <div className="text-lg sm:text-xl text-sky-200 font-medium">
                  {weatherData ? getWeatherDescription(weatherData.weatherCode) : 'Loading...'}
                </div>
              </div>

              <p className="text-xs text-white/60">
                Feels like {weatherData ? convertTemp(weatherData.temperature - 1) : '--'}&deg;{tempUnit} &bull; Updated just now
              </p>
            </div>

            <div className="flex items-center justify-center">
              <div className="p-6 bg-white/10 rounded-3xl border border-white/20 shadow-inner">
                {weatherData && getWeatherIcon(weatherData.weatherCode, 'w-24 h-24')}
              </div>
            </div>
          </div>

          {/* Meteorological Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-white/15 text-xs">
            <div className="p-3 bg-white/5 rounded-2xl flex items-center gap-3">
              <Droplets className="w-5 h-5 text-sky-400" />
              <div>
                <div className="text-white/60">Humidity</div>
                <div className="font-bold text-sm">{weatherData?.humidity ?? 60}%</div>
              </div>
            </div>

            <div className="p-3 bg-white/5 rounded-2xl flex items-center gap-3">
              <Wind className="w-5 h-5 text-teal-400" />
              <div>
                <div className="text-white/60">Wind Speed</div>
                <div className="font-bold text-sm">{weatherData?.windSpeed ?? 12} km/h</div>
              </div>
            </div>

            <div className="p-3 bg-white/5 rounded-2xl flex items-center gap-3">
              <Eye className="w-5 h-5 text-amber-400" />
              <div>
                <div className="text-white/60">Visibility</div>
                <div className="font-bold text-sm">10.0 mi</div>
              </div>
            </div>

            <div className="p-3 bg-white/5 rounded-2xl flex items-center gap-3">
              <Umbrella className="w-5 h-5 text-indigo-300" />
              <div>
                <div className="text-white/60">Precipitation</div>
                <div className="font-bold text-sm">0% chance</div>
              </div>
            </div>
          </div>
        </div>

        {/* 7-Day Forecast */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/15">
          <h3 className="font-bold text-sm sm:text-base mb-4 text-white/90">7-Day Weather Outlook</h3>
          <div className="grid grid-cols-2 sm:grid-cols-7 gap-2.5">
            {weatherData?.daily.map((day, idx) => {
              const dayName =
                idx === 0
                  ? 'Today'
                  : new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' });

              return (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center space-y-2 flex flex-col items-center justify-between"
                >
                  <span className="text-xs font-semibold text-white/80">{dayName}</span>
                  <div>{getWeatherIcon(day.weatherCode, 'w-7 h-7')}</div>
                  <div className="text-xs">
                    <span className="font-bold">{convertTemp(day.maxTemp)}&deg;</span>
                    <span className="text-white/50 ml-1">{convertTemp(day.minTemp)}&deg;</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
