import type { Metadata } from 'next';
import { Fraunces, Inter, Geist_Mono } from 'next/font/google';
import './globals.css';
import { JsonLd } from '@/components/JsonLd';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['300', '400', '500', '700'],
});
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

const BASE = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://khaate.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: 'Khaate — Tera Swiggy Roast AI in Hinglish',
    template: '%s · Khaate',
  },
  description: 'Khaate roasts your Swiggy order history in Hinglish. AI receipt therapist by HyperBrain Labs. ₹19 per roast, screenshot-ready.',
  keywords: ['khaate', 'swiggy roast', 'AI roast swiggy', 'tera swiggy', 'hinglish AI', 'swiggy receipt', 'food order roast', 'india AI app'],
  applicationName: 'Khaate',
  authors: [{ name: 'HyperBrain Labs', url: 'https://hyperbrain-web.vercel.app' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: BASE,
    siteName: 'Khaate',
    title: 'Khaate — Tera Swiggy Roast AI',
    description: 'AI ne dekha hai tera order history. Ab tu bhi dekh.',
    images: [{
      url: '/api/og?archetype=BIRYANI_MONOGAMIST&text=Tera%20Swiggy%20roast%20karenge.',
      width: 1200, height: 630, alt: 'Khaate — Swiggy Roast AI',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@khaate',
    title: 'Khaate — Tera Swiggy Roast AI',
    description: 'AI ne dekha hai tera order history. Ab tu bhi dekh.',
    images: ['/api/og?archetype=BIRYANI_MONOGAMIST&text=Tera%20Swiggy%20roast%20karenge.'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  icons: { icon: '/favicon.ico' },
};

const ORG_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Khaate',
  url: BASE,
  description: 'Hinglish AI that roasts your Swiggy order history.',
  inLanguage: ['en-IN', 'hi-IN'],
  areaServed: 'IN',
  founder: { '@type': 'Organization', name: 'HyperBrain Labs', url: 'https://hyperbrain-web.vercel.app' },
};

const APP_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Khaate — Swiggy Roast AI',
  url: BASE,
  applicationCategory: 'EntertainmentApplication',
  operatingSystem: 'Web',
  browserRequirements: 'Requires JavaScript',
  inLanguage: ['en-IN', 'hi-IN'],
  description: 'AI tool that roasts your Swiggy order history in Hinglish. Pay ₹19 once, get a personalised verdict + share card.',
  offers: { '@type': 'Offer', price: '19', priceCurrency: 'INR' },
  publisher: { '@type': 'Organization', name: 'HyperBrain Labs' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${inter.variable} ${geistMono.variable}`}>
      <head>
        <JsonLd data={ORG_LD} />
        <JsonLd data={APP_LD} />
      </head>
      <body className="min-h-screen antialiased font-sans">{children}</body>
    </html>
  );
}
