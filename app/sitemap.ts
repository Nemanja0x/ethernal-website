import type { MetadataRoute } from 'next';
import { pageUrls } from './seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return pageUrls.map(url => ({ url }));
}
