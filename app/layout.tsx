import type { Metadata } from 'next';
import { Fraunces, Inter, Geist_Mono } from 'next/font/google';
import './globals.css';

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

export const metadata: Metadata = {
  title: 'Khaate — Tera Swiggy roast karenge.',
  description: 'AI ne dekha hai tera order history. Ab tu bhi dekh.',
  metadataBase: new URL('https://khaate.app'),
  openGraph: {
    title: 'Khaate — Receipt Therapist',
    description: 'AI roasts your Swiggy order history. It is not your friend.',
    images: ['/api/og?archetype=BIRYANI_MONOGAMIST&text=Tera%20Swiggy%20roast%20karenge.'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Khaate — Tera Swiggy roast karenge.',
    description: 'AI roasts your Swiggy order history.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased font-sans">{children}</body>
    </html>
  );
}
