import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { pages } from '@/content/meta';
import { SERVICES } from '@/content/services';
import { published } from '@/content/insights';

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = published.length ? ['/insights', ...published.map(post => '/insights/' + post.slug)] : [];
  return [...Object.keys(pages), ...SERVICES.map(service => '/services/' + service.slug), ...articles]
    .map(path => ({url: new URL(path, site.siteUrl).href}));
}
