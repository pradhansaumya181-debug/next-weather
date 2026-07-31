import './globals.css';

export const metadata = {
  title: 'Weather App',
  description: 'Search any city and get live weather info.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="app-container">{children}</main>
      </body>
    </html>
  );
}
