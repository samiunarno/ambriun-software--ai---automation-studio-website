import type { Metadata } from 'next';
import { languages, site } from '@/config/site';
import { common, pages } from '@/content/meta';

export function pageMeta(path: string, title: string, description: string, published = true): Metadata {
  const url = new URL(path, site.siteUrl);
  const alt = Object.fromEntries(Object.entries(languages).filter(([, locale]) => locale.live)
    .map(([key, locale]) => [key, new URL(locale.path + path, site.siteUrl)]));
  const images = [{url: new URL('/og.png', site.siteUrl), width: 1200, height: 630, alt: common.socialAlt}];
  const fullTitle = title + ' | ' + site.name;
  return {
    title: fullTitle, description,
    alternates: published ? {canonical: url, languages: alt} : undefined,
    robots: {index: published && site.configured, follow: published},
    openGraph: {title: fullTitle, description, siteName: site.name, type: 'website', url, images},
    twitter: {card: 'summary_large_image', title: fullTitle, description, images},
  };
}

export function staticMeta(path: keyof typeof pages) {
  const [title, description] = pages[path];
  return pageMeta(path, title, description);
}
