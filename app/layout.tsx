import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { ClientAppShell } from '@/components/ClientAppShell';
import { MOTION_CONFIG } from '@/motion/config';
import 'lenis/dist/lenis.css';
import './globals.css';

const inter = localFont({
  src: '../src/assets/fonts/inter.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
});

const display = localFont({
  src: '../src/assets/fonts/space-grotesk.woff2',
  variable: '--font-space',
  weight: '300 700',
  display: 'swap',
});

const mono = localFont({
  src: '../src/assets/fonts/jetbrains-mono.woff2',
  variable: '--font-jetbrains',
  weight: '100 800',
  preload: true,
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Backbenchers Lab — Software, AI and automation for growing businesses',
  description:
    'Backbenchers Lab is a Bangladesh-based software company building powerful ERP, HRM, POS, custom web apps, mobile apps, and bilingual AI solutions.',
  openGraph: {
    title: 'Backbenchers Lab — Software, AI and automation for growing businesses',
    description:
      'Backbenchers Lab builds ERP, HRM, POS, custom web and mobile software, and 24/7 Bangla/English AI solutions.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Backbenchers Lab — Software, AI and automation for growing businesses',
    description:
      'Backbenchers Lab builds ERP, HRM, POS, custom web and mobile software, and 24/7 Bangla/English AI solutions.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const tokens = {
    '--motion-micro': `${MOTION_CONFIG.duration.micro}s`,
    '--motion-reveal': `${MOTION_CONFIG.duration.reveal}s`,
    '--motion-section': `${MOTION_CONFIG.duration.section}s`,
    '--motion-ease': MOTION_CONFIG.ease.css,
  } as React.CSSProperties;
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${display.variable} ${mono.variable}`} style={tokens}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('studio-theme')==='light')document.documentElement.dataset.theme='light'}catch{}" }}/>
      </head>
      <body className="antialiased">
        <ClientAppShell>{children}</ClientAppShell>
      </body>
    </html>
  );
}
