# 🌤️ Weatherly — Next.js Weather App

A clean, real-time weather application built with **Next.js (App Router)** and vanilla JavaScript (no TypeScript). Search any city in the world and get live weather data, an hourly forecast, and a 5-day outlook — with a background that dynamically changes based on real weather conditions (sunny, rainy, thunderstorm, snow, night sky, and more).

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![JavaScript](https://img.shields.io/badge/JavaScript-No%20TypeScript-yellow?style=flat-square&logo=javascript)
![Open--Meteo](https://img.shields.io/badge/API-Open--Meteo-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

- 🔍 **Search any city** — powered by a live geocoding API
- 🌡️ **Real-time weather data** — always fresh, `cache: 'no-store'` on every fetch, no stale data
- ⏱️ **Hourly forecast** — next 6 hours at a glance
- 📅 **5-day forecast** — plan your week ahead
- 🎨 **Dynamic weather backgrounds** — animated sun glow, twinkling stars at night, falling rain, flashing lightning during thunderstorms, and drifting snow — all driven by the actual weather code returned from the API
- ⚡ **Server Components by default** — client-side JavaScript is only shipped where it's actually needed (the search bar)
- 🛡️ **Proper error & not-found handling** — invalid cities and failed API calls are handled gracefully using Next.js's built-in `error.js` and `not-found.js` conventions
- 💀 **Loading skeletons** — smooth loading states using Next.js's `loading.js` convention

---

## 🖥️ Tech Stack

| Tech | Purpose |
|---|---|
| [Next.js](https://nextjs.org/) (App Router) | Framework — routing, Server Components, streaming |
| JavaScript (no TypeScript) | Application logic |
| [Open-Meteo API](https://open-meteo.com/) | Free, no API-key-required geocoding + weather data |
| Plain CSS | Custom-built UI, no component libraries |

---

## 📁 Project Structure

```
weather-app/
├── app/
│   ├── layout.js                 → Root layout + navbar
│   ├── globals.css               → All app styling & animations
│   ├── page.js                   → Home page — city search
│   ├── loading.js                → Root loading skeleton
│   ├── error.js                  → Error boundary
│   ├── not-found.js              → 404 page
│   └── weather/
│       └── [city]/
│           ├── page.js           → City weather detail (fetches live data)
│           └── loading.js        → Weather-specific loading skeleton
├── components/
│   ├── SearchBar.js              → Client Component (handles input + navigation)
│   ├── WeatherCard.js            → Server Component (stat card)
│   └── WeatherDetail.js          → Server Component (main weather display)
└── package.json
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

No environment variables or API keys are required — Open-Meteo is completely free to use.

---

## 🌐 How It Works

1. User searches for a city on the home page (`/`)
2. `SearchBar.js` (a Client Component) navigates to `/weather/[city]`
3. The dynamic route (`app/weather/[city]/page.js`) is a Server Component that:
   - Fetches coordinates for the city from Open-Meteo's **geocoding API**
   - If the city isn't found → triggers Next.js's built-in `notFound()`
   - Fetches live weather + hourly + daily forecast for those coordinates
   - If the fetch fails → throws an error, caught by `error.js`
   - Every fetch uses `cache: 'no-store'` to guarantee fresh, real-time data
4. The weather code returned by the API determines the **theme** (clear / rain / thunderstorm / cloudy / fog / snow) and whether it's day or night — this drives the animated background

---

## 📸 Preview

> Add your own screenshots here once deployed, e.g.:
>
> ```md
> ![Home Page](./screenshots/home.png)
> ![Weather Detail](./screenshots/weather-detail.png)
> ```

---

## 🛠️ Built With Care

This project avoids caching pitfalls, handles edge cases (invalid city names, failed API calls), and keeps client-side JavaScript to a minimum by leaning on React Server Components wherever interactivity isn't required.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙌 Acknowledgements

- [Open-Meteo](https://open-meteo.com/) — free weather & geocoding API, no key required
- [Next.js](https://nextjs.org/) — the React framework used to build this app
