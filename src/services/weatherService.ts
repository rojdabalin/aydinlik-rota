import { WeatherInfo } from '../types';

// WMO Weather Interpretation Codes (WW)
const WMO_CODE_MAP: Record<number, { text: string; icon: string }> = {
  0: { text: 'Açık', icon: '☀️' },
  1: { text: 'Çoğunlukla Açık', icon: '🌤️' },
  2: { text: 'Parçalı Bulutlu', icon: '⛅' },
  3: { text: 'Çok Bulutlu', icon: '☁️' },
  45: { text: 'Sisli', icon: '🌫️' },
  48: { text: 'Kırağılı Sis', icon: '🌫️' },
  51: { text: 'Hafif Çisenti', icon: '🌦️' },
  53: { text: 'Orta Çisenti', icon: '🌦️' },
  55: { text: 'Yoğun Çisenti', icon: '🌧️' },
  61: { text: 'Hafif Yağmur', icon: '🌧️' },
  63: { text: 'Orta Şiddetli Yağmur', icon: '🌧️' },
  65: { text: 'Kuvvetli Yağmur', icon: '🌧️' },
  71: { text: 'Hafif Kar Yağışı', icon: '🌨️' },
  73: { text: 'Orta Kar Yağışı', icon: '🌨️' },
  75: { text: 'Yoğun Kar Yağışı', icon: '❄️' },
  80: { text: 'Hafif Sağanak Yağış', icon: '🌦️' },
  81: { text: 'Orta Sağanak Yağış', icon: '🌧️' },
  82: { text: 'Şiddetli Sağanak Yağış', icon: '⛈️' },
  95: { text: 'Gök Gürültülü Fırtına', icon: '⛈️' },
  96: { text: 'Dolu ile Fırtına', icon: '⛈️' },
  99: { text: 'Şiddetli Dolulu Fırtına', icon: '⛈️' },
};

export async function fetchLiveWeather(
  lat: number = 40.9888,
  lng: number = 29.0290,
  regionName: string = 'Kadıköy'
): Promise<WeatherInfo | null> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&hourly=precipitation_probability,precipitation&forecast_hours=3&timezone=auto`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const response = await fetch(url, {
      signal: controller.signal,
      cache: 'no-store',
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      console.warn('Open-Meteo HTTP error:', response.status);
      return null;
    }

    const data = await response.json();

    const current = data.current;
    if (!current) return null;

    const weatherCode = current.weather_code ?? 0;
    const wmo = WMO_CODE_MAP[weatherCode] || { text: 'Belirsiz', icon: '🌡️' };
    const temp = Math.round(current.temperature_2m ?? 15);
    const windSpeed = Math.round(current.wind_speed_10m ?? 8);

    // Look at hourly precipitation probability in next 2 hours
    const hourlyProbs: number[] = data.hourly?.precipitation_probability || [];
    const maxUpcomingProb = hourlyProbs.length > 0 ? Math.max(...hourlyProbs.slice(0, 3)) : 0;

    // Environmental contextual notices
    let contextAlert: string | undefined = undefined;

    if (maxUpcomingProb >= 50 || current.precipitation > 0) {
      contextAlert = 'Yürüyüş sırasında yağış bekleniyor. Şemsiyenizi yanınıza almanız önerilir.';
    } else if (maxUpcomingProb >= 25) {
      contextAlert = 'Önümüzdeki saatlerde hafif yağış ihtimali (%' + maxUpcomingProb + ') bulunuyor.';
    } else if (windSpeed >= 35) {
      contextAlert = 'Bölgede kuvvetli rüzgâr (' + windSpeed + ' km/s) esiyor.';
    }

    return {
      region: regionName,
      temperature: temp,
      weatherCode,
      description: `${wmo.icon} ${wmo.text}`,
      precipitationProbability: maxUpcomingProb,
      windSpeed,
      contextAlert,
      isLive: true,
      updatedAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    };
  } catch (error) {
    console.warn('Weather fetch error:', error);
    return null;
  }
}

