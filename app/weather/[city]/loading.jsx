export default function WeatherLoading() {
  return (
    <div style={{ textAlign: 'center', width: '100%', maxWidth: 560 }}>
      <div className="skeleton skeleton-title" style={{ margin: '0 auto' }} />
      <div className="skeleton skeleton-temp" style={{ margin: '0 auto' }} />
      <div className="skeleton-grid">
        <div className="skeleton skeleton-card" />
        <div className="skeleton skeleton-card" />
        <div className="skeleton skeleton-card" />
      </div>
    </div>
  );
}
