import './globals.css';

export const metadata = {
  title: 'Justin Park | Software Engineer & Product Leader',
  description:
    'Interactive portfolio showcasing product thinking, technical leadership, and passion for building great experiences.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#010A13" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Cinzel — ceremonial fantasy serif (closest to Riot's Beaufort) */}
        {/* Rajdhani — technical military sans for body/labels */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Rajdhani:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ backgroundColor: '#010A13' }}>
        {children}
      </body>
    </html>
  );
}
