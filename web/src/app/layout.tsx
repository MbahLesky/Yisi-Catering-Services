import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '../styles/tokens.css';
import './globals.css';
import { SITE_URL } from '@/lib/site';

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

// SEO: what Google shows in search results, and what WhatsApp, Facebook, X and
// LinkedIn show when the link is shared. The preview picture itself is the file
// opengraph-image.jpg in this folder (made from social/og-image.html).
const description =
  'Yisi Catering Services cooks Cameroonian traditional dishes (ndolé, achu, eru, ekwang, koki) and modern favourites (jollof rice, grilled chicken, pastries) for weddings, corporate events, engagements and house parties in Cameroon. Order on WhatsApp: 6 77 48 46 94.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Yisi Catering Services | Event Catering in Cameroon',
    template: '%s | Yisi Catering Services',
  },
  description,
  applicationName: 'Yisi Catering Services',
  keywords: [
    'catering Cameroon', 'event catering', 'wedding catering Cameroon', 'corporate catering',
    'Cameroonian food', 'ndolé', 'achu', 'eru', 'jollof rice', 'traiteur Cameroun', 'Yisi Catering',
  ],
  category: 'food',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Yisi Catering Services',
    locale: 'en_CM',
    title: 'Yisi Catering Services | Taste Excellence, Served Fresh',
    description: 'Traditional & modern meals for weddings, corporate events, engagements and house parties in Cameroon. Pick your dishes and order on WhatsApp.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yisi Catering Services | Taste Excellence, Served Fresh',
    description: 'Traditional & modern meals for every event in Cameroon. Order on WhatsApp: 6 77 48 46 94.',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  formatDetection: { telephone: true, email: true },
};

export const viewport: Viewport = { themeColor: '#161311' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${dmSans.variable} ${kaushan.variable}`}>
      <body>{children}</body>
    </html>
  );
}
