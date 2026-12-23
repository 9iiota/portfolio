import type { Metadata, Viewport } from 'next';
import { Special_Gothic } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const gothic = Special_Gothic({
  subsets: ['latin', 'latin-ext'],
  weight: 'variable',
  variable: '--font-gothic',
});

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
  themeColor: '#bfe0f5',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={gothic.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
