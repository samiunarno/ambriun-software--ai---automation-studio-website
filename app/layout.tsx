import type { Metadata } from 'next';
import {
  DM_Sans,
  JetBrains_Mono,
  Noto_Sans_Bengali,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { ClientAppShell } from '@/components/ClientAppShell';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const bengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-bengali',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains',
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
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${dmSans.variable} ${bengali.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="bg-white text-[#0F172A] antialiased">
        <ClientAppShell>{children}</ClientAppShell>
      </body>
    </html>
  );
}
