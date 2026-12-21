import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {userAgent: '*', disallow: site.configured ? ['/api/'] : '/'},
    ...(site.configured && {sitemap: site.siteUrl + '/sitemap.xml'}),
  };
}
