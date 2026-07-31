
'use client';

export default function Error({ error, reset }) {
  return (
    <div className="status-page">
      <h1>Something went wrong</h1>
      <p>{error?.message || 'Weather data fetch nahi ho payi.'}</p>
      <button onClick={() => reset()}>Try Again</button>
    </div>
  );
}
