import type { Metadata } from 'next';
import { origin } from './seo';
import './globals.css';

export const metadata: Metadata = { metadataBase: new URL(origin) };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
