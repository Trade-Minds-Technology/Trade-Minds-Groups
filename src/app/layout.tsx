import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import './globals.css';
import './controls.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Motion } from '@/components/Motion';
import { assetPath, onHold } from '@/lib/site';
import { office } from '@/content/company';
import { siteUrl } from '@/lib/seo';
import { headerNavigation } from '@/lib/navigation';

const dm = localFont({ src: '../../assets/fonts/dm-sans.woff2', variable: '--font', display: 'swap', weight: '100 1000' });

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: office.name,
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  title: { default: 'Trade Minds Groups · Business growth and transformation', template: '%s · Trade Minds Groups' },
  description: 'Strategy, marketing, hiring, training and business systems coordinated for small and medium-sized businesses.',
  icons: { icon: assetPath('/brand/mark.webp') },
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#d3eaff' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={dm.variable} data-scroll-behavior="smooth">
      <body>
        {/* Keep the splash host stable through hydration. Its artwork lives in a shadow root. */}
        <div id="tmg-splash" suppressHydrationWarning/>
        <Script src={assetPath('/startup-loader.js')} strategy="afterInteractive" data-min-ms="1100" />
        <a className="skip" href="#main">Skip to content</a>
        {!onHold && <Header menu={headerNavigation()} />}
        <main id="main" tabIndex={-1}>{children}</main>
        {!onHold && <Footer />}
        <Motion />
      </body>
    </html>
  );
}
