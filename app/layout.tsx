import type { Metadata, Viewport } from 'next';
import { Anybody, Archivo } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

// Anybody for what's printed on the boxes, Archivo for everything you read.
const print = Anybody({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-print' });
const text = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-text' });

const title = 'Burak Kiliç, software developer in Rotterdam';
const description =
  'Browser extensions, automation and data projects by Burak Kiliç, a software developer and computer science student in Rotterdam.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.burak-kilic.com'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#08703f',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${print.variable} ${text.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
