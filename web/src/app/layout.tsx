import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '../styles/tokens.css';
import './globals.css';

// Brand fonts, self-hosted from brand/fonts. next/font preloads them and
// prevents the text from jumping when they finish loading.
const fredoka = localFont({
  variable: '--font-fredoka',
  display: 'swap',
  src: [
    { path: '../fonts/Fredoka-500-latin.woff2', weight: '500' },
    { path: '../fonts/Fredoka-600-latin.woff2', weight: '600' },
    { path: '../fonts/Fredoka-700-latin.woff2', weight: '700' },
  ],
});
const dmSans = localFont({
  variable: '--font-dmsans',
  display: 'swap',
  src: [
    { path: '../fonts/DMSans-400-latin.woff2', weight: '400' },
    { path: '../fonts/DMSans-500-latin.woff2', weight: '500' },
    { path: '../fonts/DMSans-700-latin.woff2', weight: '700' },
  ],
});
const kaushan = localFont({
  variable: '--font-kaushan',
  display: 'swap',
  src: '../fonts/KaushanScript-400-latin.woff2',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
  title: 'Yisi Catering Services | Traditional & modern meals for every event',
  description:
    'Yisi Catering Services cooks Cameroonian traditional dishes and modern favourites for weddings, corporate events, engagements and house parties. Call 6 77 48 46 94.',
  openGraph: {
    title: 'Yisi Catering Services',
    description: 'Taste Excellence, Served Fresh. Traditional & modern meals for every event in Cameroon.',
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#161311' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${dmSans.variable} ${kaushan.variable}`}>
      <body>{children}</body>
    </html>
  );
}
