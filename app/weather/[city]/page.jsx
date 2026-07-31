import { notFound } from 'next/navigation';
import WeatherDetail from '@/components/WeatherDetail';


function describeWeather(code) {
  const map = {
    0: ['Clear sky', '☀️', 'clear'],
    1: ['Mainly clear', '🌤️', 'clear'],
    2: ['Partly cloudy', '⛅', 'cloudy'],
    3: ['Overcast', '☁️', 'cloudy'],
    45: ['Fog', '🌫️', 'fog'],
    48: ['Rime fog', '🌫️', 'fog'],
    51: ['Light drizzle', '🌦️', 'rain'],
    53: ['Drizzle', '🌦️', 'rain'],
    55: ['Dense drizzle', '🌧️', 'rain'],
    61: ['Slight rain', '🌧️', 'rain'],
    63: ['Moderate rain', '🌧️', 'rain'],
    65: ['Heavy rain', '🌧️', 'rain'],
    71: ['Slight snow', '🌨️', 'snow'],
    73: ['Snow', '🌨️', 'snow'],
    75: ['Heavy snow', '❄️', 'snow'],
    80: ['Rain showers', '🌦️', 'rain'],
    81: ['Rain showers', '🌧️', 'rain'],
    82: ['Violent showers', '🌧️', 'rain'],
    95: ['Thunderstorm', '⛈️', 'thunderstorm'],
    96: ['Thunderstorm w/ hail', '⛈️', 'thunderstorm'],
    99: ['Severe thunderstorm', '⛈️', 'thunderstorm'],
  };
  return map[code] || ['Unknown', '🌡️', 'clear'];
}

async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    city
  )}&count=1&language=en&format=json`;

  const res = await fetch(url, { cache: 'no-store' });
  const data = await res.json();
  return data.results?.[0] || null;
}

async function getWeather(lat, lon) {

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current_weather=true` +
    `&hourly=temperature_2m,relative_humidity_2m,weathercode` +
    `&daily=weathercode,temperature_2m_max,temperature_2m_min` +
    `&forecast_days=6&timezone=auto`;

  const res = await fetch(url, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error('Weather API failed to respond');
  }
  return res.json();
}

export default async function WeatherPage({ params }) {
  const { city } = await params;
  const decodedCity = decodeURIComponent(city);

  const location = await getCoordinates(decodedCity);
  if (!location) {
    notFound();
  }

  const weatherData = await getWeather(location.latitude, location.longitude);
  const current = weatherData.current_weather;
  const [description, icon, theme] = describeWeather(current.weathercode);

  const currentHourIndex = weatherData.hourly.time.findIndex(
    (t) => t === current.time
  );
  const humidity =
    weatherData.hourly.relative_humidity_2m[currentHourIndex] ?? 'N/A';


  const hourlyForecast = weatherData.hourly.time
    .slice(currentHourIndex, currentHourIndex + 6)
    .map((time, i) => {
      const idx = currentHourIndex + i;
      const [, hIcon] = describeWeather(weatherData.hourly.weathercode[idx]);
      return {
        time,
        temp: Math.round(weatherData.hourly.temperature_2m[idx]),
        icon: hIcon,
      };
    });

 
  const dailyForecast = weatherData.daily.time.map((date, i) => {
    const [, dIcon] = describeWeather(weatherData.daily.weathercode[i]);
    return {
      date,
      max: Math.round(weatherData.daily.temperature_2m_max[i]),
      min: Math.round(weatherData.daily.temperature_2m_min[i]),
      icon: dIcon,
    };
  });

  return (
    <div className="weather-page-wrapper">
      <WeatherDetail
        cityName={location.name}
        country={location.country}
        temperature={current.temperature}
        windSpeed={current.windspeed}
        humidity={humidity}
        description={description}
        icon={icon}
        theme={theme}
        isDay={current.is_day === 1}
        hourlyForecast={hourlyForecast}
        dailyForecast={dailyForecast}
      />
    </div>

  );
}
