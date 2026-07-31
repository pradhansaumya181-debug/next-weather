// import SearchBar from '@/components/SearchBar';
// import Link from 'next/link';

// export default function HomePage() {
//   return (
//     <div className="landing">

//       <div className="blob blob-1" />
//       <div className="blob blob-2" />
//       <div className="blob blob-3" />

//       <div className="landing-content">
//         <div className="landing-icon-wrapper">
//           <div className="landing-icon icon-rain">🌧️</div>
//           <div className="landing-icon icon-storm">⛈️</div>
//           <div className="landing-icon icon-sun">☀️</div>
//         </div>
//         <h1 className="landing-title">Weatherly</h1>
//         <p className="landing-subtitle">
//           Get live, real-time weather for any city in the world instantly.
//         </p>

//         <SearchBar />

//         <div className="quick-cities">
//           <span className="quick-label">Trending:</span>
//           <Link href="/weather/Mumbai" className="quick-chip">Mumbai</Link>
//           <Link href="/weather/Delhi" className="quick-chip">Delhi</Link>
//           <Link href="/weather/London" className="quick-chip">London</Link>
//           <Link href="/weather/Tokyo" className="quick-chip">Tokyo</Link>
//           <Link href="/weather/Dubai" className="quick-chip">Dubai</Link>
//         </div>

//         <div className="feature-grid">
//           <div className="feature-card">
//             <div className="feature-icon">🌡️</div>
//             <div className="feature-title">Live Temperature</div>
//             <div className="feature-desc">Real-time data, no caching, always fresh</div>
//           </div>
//           <div className="feature-card">
//             <div className="feature-icon">⏱️</div>
//             <div className="feature-title">Hourly Forecast</div>
//             <div className="feature-desc">Complete forecast for the next 6 hours</div>
//           </div>
//           <div className="feature-card">
//             <div className="feature-icon">📅</div>
//             <div className="feature-title">5-Day Outlook</div>
//             <div className="feature-desc">Ready for your whole week&apos;s planning</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// app/page.js
import { Suspense } from 'react';
import SearchBar from '@/components/SearchBar';
import Link from 'next/link';

// SearchBar load hone tak ye skeleton dikhega
function SearchBarSkeleton() {
  return (
    <div className="search-form">
      <div className="skeleton search-input-skeleton" />
      <div className="skeleton search-btn-skeleton" />
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="landing">

      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="landing-content">
        <div className="landing-icon-wrapper">
          <div className="landing-icon icon-rain">🌧️</div>
          <div className="landing-icon icon-storm">⛈️</div>
          <div className="landing-icon icon-sun">☀️</div>
        </div>
        <h1 className="landing-title">Weatherly</h1>
        <p className="landing-subtitle">
          Get live, real-time weather for any city in the world instantly.
        </p>

        <Suspense fallback={<SearchBarSkeleton />}>
          <SearchBar />
        </Suspense>

        <div className="quick-cities">
          <span className="quick-label">Trending:</span>
          <Link href="/weather/Mumbai" className="quick-chip">Mumbai</Link>
          <Link href="/weather/Delhi" className="quick-chip">Delhi</Link>
          <Link href="/weather/London" className="quick-chip">London</Link>
          <Link href="/weather/Tokyo" className="quick-chip">Tokyo</Link>
          <Link href="/weather/Dubai" className="quick-chip">Dubai</Link>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🌡️</div>
            <div className="feature-title">Live Temperature</div>
            <div className="feature-desc">Real-time data, no caching, always fresh</div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏱️</div>
            <div className="feature-title">Hourly Forecast</div>
            <div className="feature-desc">Complete forecast for the next 6 hours</div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <div className="feature-title">5-Day Outlook</div>
            <div className="feature-desc">Ready for your whole week&apos;s planning</div>
          </div>
        </div>
      </div>
    </div>
  );
}
