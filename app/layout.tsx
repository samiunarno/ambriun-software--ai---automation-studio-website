import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { SiteMotion } from '@/components/SiteMotion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { site, isPublicLink } from '@/config/site';
import { common } from '@/content/meta';
import './globals.css';

const inter = localFont({src: '../src/assets/fonts/inter.woff2', variable: '--font-inter', preload: false, weight: '100 900', display: 'swap'});
const sora = localFont({src: '../src/assets/fonts/sora.woff2', variable: '--font-sora', weight: '100 800', display: 'swap'});
export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  icons: { apple: '/apple-touch-icon.png' },
};
const organization = {
  '@context': 'https://schema.org', '@type': 'Organization',
  name: site.name, slogan: site.tagline,
  ...(site.configured && { url: site.siteUrl, logo: site.siteUrl + '/apple-touch-icon.png' }),
  ...(isPublicLink(site.linkedin) && { sameAs: [site.linkedin] }),
};
const preferences = `try{for(const [key,value] of [['theme','dark'],['motion','paused']])if(localStorage.getItem('ambriun-'+key)===value)document.documentElement.dataset[key]=value}catch{}`;

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={inter.variable + ' ' + sora.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: preferences }} /></head>
      <body>
        <a className="skip-link" href="#main">{common.skip}</a>
        <SiteMotion />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
