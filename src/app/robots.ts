import type { MetadataRoute } from 'next';
import { getContent } from '@/content/read';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', getContent().site.url).href,
  };
}
