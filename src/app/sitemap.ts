import { getAllPosts } from '@/lib/mdx';

const SITE_URL = 'https://www.sunilkarki98.com.np';

export default async function sitemap() {
  const staticPages = [
    {
      url: SITE_URL,
      lastModified: new Date('2026-11-30'),
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date('2026-11-30'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ne/blog`,
      lastModified: new Date('2026-11-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  const [postsEn, postsNe] = await Promise.all([
    getAllPosts('blog', 'en'),
    getAllPosts('blog', 'ne'),
  ]);

  const blogPagesEn = postsEn.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.frontmatter.updated || post.frontmatter.date),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const blogPagesNe = postsNe.map((post) => ({
    url: `${SITE_URL}/ne/blog/${post.slug}`,
    lastModified: new Date(post.frontmatter.updated || post.frontmatter.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...blogPagesEn, ...blogPagesNe];
}
