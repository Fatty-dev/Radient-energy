import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';
import { projects } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/solutions', '/projects', '/industries', '/partnerships', '/insights', '/contact', '/privacy', '/cookies', '/terms'];
  return [
    ...routes.map((r) => ({ url: `${siteConfig.url}${r}`, lastModified: new Date() })),
    ...projects.map((p) => ({ url: `${siteConfig.url}/projects/${p.slug}`, lastModified: new Date() })),
  ];
}
