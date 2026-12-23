'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useTheme } from 'next-themes';

export type ThemeMode = 'light' | 'dark' | 'system';
export type TimePhase = 'dawn' | 'morning' | 'afternoon' | 'goldenHour' | 'sunset' | 'twilight' | 'night';
export type WeatherState = 'clear' | 'partlyCloudy' | 'cloudy' | 'rain' | 'heavyRain' | 'thunderstorm' | 'fog' | 'snow';
export type LocationRegion = 'india' | 'us' | 'europe' | 'asia' | 'global';

export interface EnvironmentState {
  themeMode: ThemeMode;
  timePhase: TimePhase;
  weatherState: WeatherState;
  temperature: number | null;
  cloudCover: number; // 0 to 100%
  precipitation: number; // mm
  windSpeed: number; // km/h
  isWindy: boolean;
  location: string;
  country: string;
  region: LocationRegion;
  localTime: string;
  isDay: boolean;
  weatherDescription: string;
  effectiveTheme: 'light' | 'dark';
  isSimulating: boolean;
  latitude: number;
  longitude: number;
  timezone: string;
  sunPosition: { x: number; y: number };
  moonPosition: { x: number; y: number };
  setThemeMode: (mode: ThemeMode) => void;
  setCustomLocation: (city: string, lat?: number, lon?: number, timezone?: string) => Promise<void>;
  setTimePhaseOverride: (phase: TimePhase | null) => void;
  setWeatherOverride: (weather: WeatherState | null) => void;
  resetToLiveLocation: () => void;
  refreshWeather: () => void;
}

const defaultState: EnvironmentState = {
  themeMode: 'system',
  timePhase: 'afternoon',
  weatherState: 'clear',
  temperature: 28,
  cloudCover: 20,
  precipitation: 0,
  windSpeed: 10,
  isWindy: false,
  location: 'Hyderabad',
  country: 'India',
  region: 'india',
  localTime: '',
  isDay: true,
  weatherDescription: 'Clear',
  effectiveTheme: 'light',
  isSimulating: false,
  latitude: 17.385,
  longitude: 78.4867,
  timezone: 'Asia/Kolkata',
  sunPosition: { x: 50, y: 18 },
  moonPosition: { x: 82, y: 22 },
  setThemeMode: () => {},
  setCustomLocation: async () => {},
  setTimePhaseOverride: () => {},
  setWeatherOverride: () => {},
  resetToLiveLocation: () => {},
  refreshWeather: () => {},
};

const EnvironmentContext = createContext<EnvironmentState>(defaultState);

export function useEnvironment() {
  return useContext(EnvironmentContext);
}

// Map WMO Weather Codes to visual weather states
function mapWmoCode(code: number): { state: WeatherState; description: string; defaultCloud: number } {
  if (code === 0) return { state: 'clear', description: 'Clear Sky', defaultCloud: 5 };
  if (code === 1) return { state: 'clear', description: 'Mainly Clear', defaultCloud: 20 };
  if (code === 2) return { state: 'partlyCloudy', description: 'Partly Cloudy', defaultCloud: 45 };
  if (code === 3) return { state: 'cloudy', description: 'Overcast', defaultCloud: 85 };
  if (code === 45 || code === 48) return { state: 'fog', description: 'Fog / Mist', defaultCloud: 90 };
  if (code >= 51 && code <= 55) return { state: 'rain', description: 'Light Drizzle', defaultCloud: 75 };
  if (code >= 61 && code <= 63) return { state: 'rain', description: 'Rain', defaultCloud: 85 };
  if (code === 65 || code === 67 || (code >= 80 && code <= 82)) return { state: 'heavyRain', description: 'Heavy Rain', defaultCloud: 95 };
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return { state: 'snow', description: 'Snow', defaultCloud: 80 };
  if (code >= 95 && code <= 99) return { state: 'thunderstorm', description: 'Thunderstorm', defaultCloud: 100 };
  return { state: 'clear', description: 'Clear', defaultCloud: 15 };
}

// Helper: parse "YYYY-MM-DDTHH:MM" into minutes from midnight without timezone shift
function parseLocalIsoMinutes(isoStr: string | undefined): number | null {
  if (!isoStr || typeof isoStr !== 'string') return null;
  const match = isoStr.match(/T(\d{1,2}):(\d{2})/);
  if (!match) return null;
  return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
}

// Helper: compute solar phase & isDay from current total minutes and sunrise/sunset
function computeSolarPhase(
  currentTotalMinutes: number,
  srMinutes: number,
  ssMinutes: number
): { phase: TimePhase; isDay: boolean } {
  const dawnStart = srMinutes - 50;
  const morningStart = srMinutes + 25;
  const afternoonStart = 11 * 60 + 30;
  const goldenHourStart = ssMinutes - 60;
  const sunsetStart = ssMinutes;
  const twilightStart = ssMinutes + 35;
  const nightStart = ssMinutes + 75;

  if (currentTotalMinutes >= dawnStart && currentTotalMinutes < morningStart) {
    return { phase: 'dawn', isDay: true };
  }
  if (currentTotalMinutes >= morningStart && currentTotalMinutes < afternoonStart) {
    return { phase: 'morning', isDay: true };
  }
  if (currentTotalMinutes >= afternoonStart && currentTotalMinutes < goldenHourStart) {
    return { phase: 'afternoon', isDay: true };
  }
  if (currentTotalMinutes >= goldenHourStart && currentTotalMinutes < sunsetStart) {
    return { phase: 'goldenHour', isDay: true };
  }
  if (currentTotalMinutes >= sunsetStart && currentTotalMinutes < twilightStart) {
    return { phase: 'sunset', isDay: false };
  }
  if (currentTotalMinutes >= twilightStart && currentTotalMinutes < nightStart) {
    return { phase: 'twilight', isDay: false };
  }
  return { phase: 'night', isDay: false };
}

export function EnvironmentProvider({ children }: { children: React.ReactNode }) {
  const { setTheme } = useTheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>('system');
  const [timePhase, setTimePhase] = useState<TimePhase>('afternoon');
  const [weatherState, setWeatherState] = useState<WeatherState>('clear');
  const [temperature, setTemperature] = useState<number | null>(28);
  const [cloudCover, setCloudCover] = useState<number>(20);
  const [precipitation, setPrecipitation] = useState<number>(0);
  const [windSpeed, setWindSpeed] = useState<number>(10);
  const [isWindy, setIsWindy] = useState<boolean>(false);
  const [location, setLocation] = useState<string>('Hyderabad');
  const [country, setCountry] = useState<string>('India');
  const [region, setRegion] = useState<LocationRegion>('india');
  const [latitude, setLatitude] = useState<number>(17.385);
  const [longitude, setLongitude] = useState<number>(78.4867);
  const [currentTimezone, setCurrentTimezone] = useState<string>('Asia/Kolkata');
  const [localTime, setLocalTime] = useState<string>('');
  const [isDay, setIsDay] = useState<boolean>(true);
  const [weatherDescription, setWeatherDescription] = useState<string>('Clear');
  const [sunriseMinutes, setSunriseMinutes] = useState<number>(6 * 60);
  const [sunsetMinutes, setSunsetMinutes] = useState<number>(18 * 60 + 30);
  const [sunPosition, setSunPosition] = useState<{ x: number; y: number }>({ x: 50, y: 18 });
  const [moonPosition, setMoonPosition] = useState<{ x: number; y: number }>({ x: 82, y: 22 });

  // Simulator Overrides
  const [timePhaseOverride, setTimePhaseOverride] = useState<TimePhase | null>(null);
  const [weatherOverride, setWeatherOverride] = useState<WeatherState | null>(null);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // Load saved theme mode from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('sai_portfolio_theme_mode') as ThemeMode | null;
      if (saved && (saved === 'light' || saved === 'dark' || saved === 'system')) {
        setThemeModeState(saved);
      }
    } catch {
      // Ignore
    }
  }, []);

  const applyDomTheme = useCallback((resolved: 'light' | 'dark') => {
    setTheme(resolved);
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.classList.remove('light', 'dark');
      root.classList.add(resolved);
      root.dataset.theme = resolved;
      root.style.colorScheme = resolved;
    }
  }, [setTheme]);

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
    const nextResolved: 'light' | 'dark' =
      mode === 'dark' ||
      (mode === 'system' && (!isDay || timePhase === 'night' || timePhase === 'sunset' || timePhase === 'twilight'))
        ? 'dark'
        : 'light';
    applyDomTheme(nextResolved);
    try {
      localStorage.setItem('sai_portfolio_theme_mode', mode);
    } catch {
      // Ignore
    }
  };

  // 1. Calculate Astronomical Sun/Moon Trajectory & Solar Phases
  const updateTimePhase = useCallback(() => {
    const now = new Date();
    
    const options: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    };
    if (currentTimezone) {
      options.timeZone = currentTimezone;
    }

    const timeFormatter = new Intl.DateTimeFormat([], options);
    setLocalTime(timeFormatter.format(now));

    let targetHours = now.getHours();
    let targetMinutes = now.getMinutes();

    if (currentTimezone) {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: currentTimezone,
        hour: 'numeric',
        minute: 'numeric',
        hour12: false,
      }).formatToParts(now);

      const hPart = parts.find(p => p.type === 'hour');
      const mPart = parts.find(p => p.type === 'minute');
      if (hPart && mPart) {
        targetHours = parseInt(hPart.value, 10);
        targetMinutes = parseInt(mPart.value, 10);
      }
    }

    const currentTotalMinutes = targetHours * 60 + targetMinutes;

    const srMinutes = sunriseMinutes;
    const ssMinutes = sunsetMinutes;

    // ASTRONOMICAL CELESTIAL POSITION TRACKING
    // 1. Sun Trajectory Arc (Rises in East at 12%, peaks at Solar Noon at 50%, sets in West at 88%)
    let dayProgress = 0.5;
    if (currentTotalMinutes >= srMinutes && currentTotalMinutes <= ssMinutes) {
      dayProgress = (currentTotalMinutes - srMinutes) / Math.max(1, ssMinutes - srMinutes);
    } else if (currentTotalMinutes < srMinutes) {
      dayProgress = 0;
    } else {
      dayProgress = 1;
    }

    const calcSunX = Math.round(12 + dayProgress * 76);
    const calcSunY = Math.round(78 - Math.sin(dayProgress * Math.PI) * 64);
    setSunPosition({ x: calcSunX, y: calcSunY });

    // 2. Moon Trajectory Arc (Rises in East, peaks at Midnight at zenith, sets in West at Dawn)
    let nightProgress = 0.5;
    if (currentTotalMinutes > ssMinutes) {
      const totalNightMin = (1440 - ssMinutes) + srMinutes;
      const elapsedNightMin = currentTotalMinutes - ssMinutes;
      nightProgress = elapsedNightMin / Math.max(1, totalNightMin);
    } else if (currentTotalMinutes < srMinutes) {
      const totalNightMin = (1440 - ssMinutes) + srMinutes;
      const elapsedNightMin = (1440 - ssMinutes) + currentTotalMinutes;
      nightProgress = elapsedNightMin / Math.max(1, totalNightMin);
    }

    const calcMoonX = Math.round(15 + nightProgress * 70);
    const calcMoonY = Math.round(74 - Math.sin(nightProgress * Math.PI) * 54);
    setMoonPosition({ x: calcMoonX, y: calcMoonY });

    const computed = computeSolarPhase(currentTotalMinutes, srMinutes, ssMinutes);

    if (!timePhaseOverride) {
      setTimePhase(computed.phase);
      setIsDay(computed.isDay);
    } else {
      setTimePhase(timePhaseOverride);
      setIsDay(timePhaseOverride !== 'sunset' && timePhaseOverride !== 'twilight' && timePhaseOverride !== 'night');
    }
  }, [sunriseMinutes, sunsetMinutes, currentTimezone, timePhaseOverride]);

  // Real-time clock tick (every second)
  useEffect(() => {
    updateTimePhase();
    const interval = setInterval(updateTimePhase, 1000);
    return () => clearInterval(interval);
  }, [updateTimePhase]);

  // 2. Weather Engine (Live Open-Meteo API Fetch)
  const fetchWeather = useCallback(async (customLat?: number, customLon?: number, customName?: string, customCountry?: string, customTz?: string) => {
    try {
      let lat = customLat ?? 17.385;
      let lon = customLon ?? 78.4867;
      let locName = customName ?? 'Hyderabad';
      let locCountry = customCountry ?? 'India';
      let tzName = customTz ?? 'Asia/Kolkata';
      let detectedRegion: LocationRegion = 'india';

      // If no custom coordinates provided, attempt browser geolocation / IP lookup
      if (customLat === undefined) {
        let gotBrowserGeo = false;

        if (typeof window !== 'undefined' && 'geolocation' in navigator) {
          try {
            const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
              navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 3500 });
            });
            if (pos && pos.coords) {
              lat = pos.coords.latitude;
              lon = pos.coords.longitude;
              gotBrowserGeo = true;
            }
          } catch {
            // Geolocation denied or timed out
          }
        }

        if (!gotBrowserGeo) {
          try {
            const geoRes = await fetch('https://ipwho.is/', { cache: 'no-store' });
            if (geoRes.ok) {
              const geoData = await geoRes.json();
              if (geoData && geoData.success !== false) {
                lat = geoData.latitude || lat;
                lon = geoData.longitude || lon;
                locName = geoData.city || geoData.region || locName;
                locCountry = geoData.country || locCountry;
                tzName = geoData.timezone?.id || tzName;
              }
            }
          } catch {
            // Keep default
          }
        }
      }

      // Region categorization
      const locCombined = `${locName} ${locCountry}`.toLowerCase();
      if (locCombined.includes('india') || locCombined.includes('hyderabad') || locCombined.includes('mumbai') || locCombined.includes('delhi')) {
        detectedRegion = 'india';
      } else if (locCombined.includes('united states') || locCombined.includes('usa') || locCombined.includes('york') || locCombined.includes('francisco') || locCombined.includes('canada')) {
        detectedRegion = 'us';
      } else if (locCombined.includes('kingdom') || locCombined.includes('london') || locCombined.includes('france') || locCombined.includes('paris') || locCombined.includes('germany') || locCombined.includes('europe')) {
        detectedRegion = 'europe';
      } else if (locCombined.includes('japan') || locCombined.includes('tokyo') || locCombined.includes('singapore') || locCombined.includes('emirates') || locCombined.includes('dubai') || locCombined.includes('asia')) {
        detectedRegion = 'asia';
      } else {
        detectedRegion = 'global';
      }

      setLocation(locName);
      setCountry(locCountry);
      setRegion(detectedRegion);
      setLatitude(lat);
      setLongitude(lon);
      setCurrentTimezone(tzName);

      // Fetch comprehensive meteorological data from Open-Meteo
      const tzParam = tzName ? encodeURIComponent(tzName) : 'auto';
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day,wind_speed_10m,relative_humidity_2m,cloud_cover,precipitation&daily=sunrise,sunset&timezone=${tzParam}`;
      const wRes = await fetch(weatherUrl, { cache: 'no-store' });
      
      if (wRes.ok) {
        const wData = await wRes.json();
        if (wData && wData.current) {
          const temp = Math.round(wData.current.temperature_2m);
          setTemperature(temp);

          const wSpeed = Math.round(wData.current.wind_speed_10m || 8);
          setWindSpeed(wSpeed);
          setIsWindy(wSpeed >= 14);

          const cCover = typeof wData.current.cloud_cover === 'number' ? wData.current.cloud_cover : 25;
          setCloudCover(cCover);

          const precip = typeof wData.current.precipitation === 'number' ? wData.current.precipitation : 0;
          setPrecipitation(precip);

          const wmo = mapWmoCode(wData.current.weather_code);
          if (!weatherOverride) {
            setWeatherState(wmo.state);
            setWeatherDescription(wmo.description);
          }

          if (wData.daily && wData.daily.sunrise && wData.daily.sunset) {
            const srMin = parseLocalIsoMinutes(wData.daily.sunrise[0]);
            const ssMin = parseLocalIsoMinutes(wData.daily.sunset[0]);
            if (srMin !== null && ssMin !== null) {
              setSunriseMinutes(srMin);
              setSunsetMinutes(ssMin);
            }
          }
        }
      }
    } catch {
      // Graceful fallback
    }
  }, [weatherOverride]);

  // Initial fetch on mount & recurring 15-min background sync
  useEffect(() => {
    fetchWeather();
    const interval = setInterval(() => fetchWeather(), 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchWeather]);

  // Custom location search handler (supports any global city / state / country)
  const setCustomLocation = async (cityName: string, lat?: number, lon?: number, timezone?: string) => {
    setIsSimulating(true);
    let targetLat = lat;
    let targetLon = lon;
    let targetTz = timezone;
    let targetName = cityName;
    let targetCountry = '';

    if (targetLat === undefined || targetLon === undefined) {
      try {
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`);
        if (geoRes.ok) {
          const geoData = await geoRes.json();
          if (geoData.results && geoData.results.length > 0) {
            const result = geoData.results[0];
            targetLat = result.latitude;
            targetLon = result.longitude;
            targetName = result.name;
            targetCountry = result.country || '';
            targetTz = result.timezone;
          }
        }
      } catch {
        // Ignore
      }
    }

    if (targetLat !== undefined && targetLon !== undefined) {
      await fetchWeather(targetLat, targetLon, targetName, targetCountry, targetTz);
    }
  };

  const resetToLiveLocation = () => {
    setIsSimulating(false);
    setTimePhaseOverride(null);
    setWeatherOverride(null);
    fetchWeather();
  };

  const refreshWeather = () => {
    fetchWeather(latitude, longitude, location, country, currentTimezone);
  };

  // Sync NextThemes & root <html> class immediately whenever mode or solar phase changes
  const effectiveTheme: 'light' | 'dark' =
    themeMode === 'dark' ||
    (themeMode === 'system' && (!isDay || timePhase === 'night' || timePhase === 'sunset' || timePhase === 'twilight'))
      ? 'dark'
      : 'light';

  useEffect(() => {
    applyDomTheme(effectiveTheme);
  }, [effectiveTheme, applyDomTheme]);

  return (
    <EnvironmentContext.Provider
      value={{
        themeMode,
        timePhase,
        weatherState,
        temperature,
        cloudCover,
        precipitation,
        windSpeed,
        isWindy,
        location,
        country,
        region,
        localTime,
        isDay,
        weatherDescription,
        effectiveTheme,
        isSimulating,
        latitude,
        longitude,
        timezone: currentTimezone,
        sunPosition,
        moonPosition,
        setThemeMode,
        setCustomLocation,
        setTimePhaseOverride,
        setWeatherOverride,
        resetToLiveLocation,
        refreshWeather,
      }}
    >
      {children}
    </EnvironmentContext.Provider>
  );
}
