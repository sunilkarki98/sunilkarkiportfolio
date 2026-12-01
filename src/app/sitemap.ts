import { getAllPosts } from '@/lib/mdx';
import type { MetadataRoute } from 'next';

const SITE_URL = 'https://www.sunilkarki98.com.np';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogAlternates = {
    languages: {
      'en-US': `${SITE_URL}/blog`,
      'ne-NP': `${SITE_URL}/ne/blog`,
      'x-default': `${SITE_URL}/blog`,
    },
  };

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date('2026-12-01'),
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date('2026-11-30'),
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: blogAlternates,
    },
    {
      url: `${SITE_URL}/ne/blog`,
      lastModified: new Date('2026-11-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: blogAlternates,
    },
  ];

  const [postsEn, postsNe] = await Promise.all([
    getAllPosts('blog', 'en'),
    getAllPosts('blog', 'ne'),
  ]);

  const neSlugs = new Set(postsNe.map((p) => p.slug));
  const enSlugs = new Set(postsEn.map((p) => p.slug));

  const postAlternates = (slug: string) => ({
    languages: {
      'en-US': `${SITE_URL}/blog/${slug}`,
      'ne-NP': `${SITE_URL}/ne/blog/${slug}`,
      'x-default': `${SITE_URL}/blog/${slug}`,
    },
  });

  const blogPagesEn: MetadataRoute.Sitemap = postsEn.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.frontmatter.updated || post.frontmatter.date),
    changeFrequency: 'monthly',
    priority: 0.8,
    ...(neSlugs.has(post.slug) ? { alternates: postAlternates(post.slug) } : {}),
  }));

  const blogPagesNe: MetadataRoute.Sitemap = postsNe.map((post) => ({
    url: `${SITE_URL}/ne/blog/${post.slug}`,
    lastModified: new Date(post.frontmatter.updated || post.frontmatter.date),
    changeFrequency: 'monthly',
    priority: 0.7,
    ...(enSlugs.has(post.slug) ? { alternates: postAlternates(post.slug) } : {}),
  }));

  return [...staticPages, ...blogPagesEn, ...blogPagesNe];
}
