import type { Metadata, Viewport } from 'next';
import { Amiri_Quran, Dela_Gothic_One, Zen_Kaku_Gothic_New } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const display = Dela_Gothic_One({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--font-display' });
const text = Zen_Kaku_Gothic_New({ weight: ['500', '700'], subsets: ['latin', 'latin-ext'], variable: '--font-text' });
const quran = Amiri_Quran({ weight: '400', subsets: ['arabic'], preload: false, variable: '--font-quran' });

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
  themeColor: '#f7b9cb',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${quran.variable}`} suppressHydrationWarning>
      <body>
        {/* Without JavaScript the dial simply stands still in the page. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
