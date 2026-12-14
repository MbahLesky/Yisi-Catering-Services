import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Served at /sitemap.xml: the list of pages for Google to index.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: 'monthly', priority: 1 }];
}
