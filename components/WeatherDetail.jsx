import WeatherCard from './WeatherCard';
import Link from 'next/link';

function formatHour(isoString) {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
}

function formatDay(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export default function WeatherDetail({
  cityName,
  country,
  temperature,
  windSpeed,
  humidity,
  description,
  icon,
  theme,
  isDay,
  hourlyForecast,
  dailyForecast,
}) {

  const bgClass = `weather-hero ${theme} ${isDay ? 'is-day' : 'is-night'}`;

  return (
    <div className={bgClass}>

      <div className="bg-layer sky" />
      {theme === 'clear' && isDay && <div className="bg-layer sun-glow" />}
      {theme === 'clear' && !isDay && <div className="bg-layer stars" />}
      {(theme === 'cloudy' || theme === 'fog') && (
        <div className="bg-layer clouds" />
      )}
      {(theme === 'rain' || theme === 'thunderstorm') && (
        <div className="bg-layer rain" />
      )}
      {theme === 'thunderstorm' && <div className="bg-layer lightning" />}
      {theme === 'snow' && <div className="bg-layer snow" />}


      <div className="hero-content">
        <div className="hero-left">
          <Link href="/" className="go-back-btn">
            ← Go to Search
          </Link>
          <div className="city-name">
            {cityName}, {country}
          </div>
          <div className="temp-big">
            <span className="weather-icon">{icon}</span>
            {Math.round(temperature)}°C
          </div>
          <div className="weather-desc">{description}</div>

          <div className="cards-grid">
            <WeatherCard label="Wind Speed" value={`${windSpeed} km/h`} />
            <WeatherCard label="Humidity" value={`${humidity}%`} />
            <WeatherCard label="Condition" value={description} />
          </div>
        </div>

        <div className="hero-right">
          {/* Hourly strip */}
          <div className="section-label">Next Hours</div>
          <div className="hourly-strip">
            {hourlyForecast.map((h, i) => (
              <div className="hourly-item" key={i}>
                <div className="hourly-time">
                  {i === 0 ? 'Now' : formatHour(h.time)}
                </div>
                <div className="hourly-icon">{h.icon}</div>
                <div className="hourly-temp">{h.temp}°</div>
              </div>
            ))}
          </div>

         
          <div className="section-label">5-Day Forecast</div>
          <div className="daily-list">
            {dailyForecast.map((d, i) => (
              <div className="daily-row" key={i}>
                <div className="daily-day">
                  {i === 0 ? 'Today' : formatDay(d.date)}
                </div>
                <div className="daily-icon">{d.icon}</div>
                <div className="daily-temps">
                  <span className="daily-min">{d.min}°</span>
                  <div className="daily-bar" />
                  <span className="daily-max">{d.max}°</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
