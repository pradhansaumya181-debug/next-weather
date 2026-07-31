import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="status-page">
      <div className="status-card">
        <div className="status-icon">🧭</div>
        <h1>City Not Found</h1>
        <p>We couldnot find the city you were looking for. Please check the spelling and try again.</p>
        <Link href="/" className="status-btn">Back to Home</Link>
      </div>
    </div>
  );
}
