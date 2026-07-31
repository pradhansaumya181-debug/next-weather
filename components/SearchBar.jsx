'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Loading from '../app/loading';

export default function SearchBar() {
  const [city, setCity] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    if (!city.trim()) return;

    setIsLoading(true);
    setTimeout(() => {
      router.push(`/weather/${encodeURIComponent(city.trim())}`);
    }, 50);
  }

  return (
    <>
      {isLoading && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: '#0a0e1a' }}>
          <Loading />
        </div>
      )}
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search-input"
          placeholder="Enter city name "
          value={city}
          onChange={(e) => setCity(e.target.value)}
          disabled={isLoading}
        />
        <button type="submit" className="search-btn" disabled={isLoading}>
          {isLoading ? <span className="spinner"></span> : 'Search'}
        </button>
      </form>
    </>
  );
}
