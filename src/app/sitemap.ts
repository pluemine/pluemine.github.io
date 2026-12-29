import type { MetadataRoute } from 'next';
import { getContent } from '@/content/read';
import { getUpdatedDay } from '@/content/updated';
import { hrefOfPost } from '@/site/writing/posts';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const { site, posts } = getContent();
  const updated = getUpdatedDay();
  return [
    { url: site.url, ...(updated && { lastModified: updated }) },
    ...posts.map(({ id }) => ({ url: new URL(hrefOfPost(id), site.url).href })),
  ];
}
