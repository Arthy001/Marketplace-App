import type { MetadataRoute } from 'next';
import { getTemplates, getArticles } from '@/sanity/lib/fetch';

export const dynamic = 'force-static';

const SITE_URL = 'https://primenexttech.solutions';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [templates, articles] = await Promise.all([getTemplates(), getArticles()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/articles`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
  ];

  const templateRoutes: MetadataRoute.Sitemap = templates.map((t) => ({
    url: `${SITE_URL}/templates/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_URL}/articles/${a.slug}`,
    lastModified: a.publishedAt ? new Date(a.publishedAt) : new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...templateRoutes, ...articleRoutes];
}
