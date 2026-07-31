// app/weather/[city]/loading.js
export default function WeatherLoading() {
  return (
    <div className="weather-loading-screen">
      <div className="spinner" />
      <p className="loading-text">Loading weather...</p>
    </div>
  );
}
