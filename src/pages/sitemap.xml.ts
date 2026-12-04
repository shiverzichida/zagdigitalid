import type { APIRoute } from 'astro';
import { BLOG_POSTS } from '../data/blogPosts';
import { isDatabaseConfigured, query } from '../lib/db';

export const prerender = false;

export const GET: APIRoute = async () => {
  const baseUrl = 'https://www.zagdigitalid.com';

  const staticPages = [
    {
      url: `${baseUrl}/`,
      lastmod: '2026-10-06T16:00:00+07:00',
      changefreq: 'daily',
      priority: '1.0',
    },
    {
      url: `${baseUrl}/product`,
      lastmod: new Date().toISOString(),
      changefreq: 'daily',
      priority: '0.9',
    },
    {
      url: `${baseUrl}/siplah-pontianak`,
      lastmod: new Date().toISOString(),
      changefreq: 'weekly',
      priority: '0.95',
    },
    {
      url: `${baseUrl}/blog`,
      lastmod: '2026-10-06T16:00:00+07:00',
      changefreq: 'daily',
      priority: '0.9',
    },
  ];

  const blogPages = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastmod: post.isoDate,
    changefreq: 'weekly',
    priority: '0.8',
  }));

  let productPages: Array<{
    url: string;
    lastmod: string;
    changefreq: string;
    priority: string;
  }> = [];

  if (isDatabaseConfigured()) {
    try {
      const res = await query<{ slug: string; updated_at: Date | string }>(
        'SELECT slug, updated_at FROM products WHERE is_published = TRUE ORDER BY updated_at DESC'
      );
      productPages = res.rows.map((row) => ({
        url: `${baseUrl}/product/${row.slug}`,
        lastmod:
          row.updated_at instanceof Date
            ? row.updated_at.toISOString()
            : new Date(row.updated_at).toISOString(),
        changefreq: 'weekly',
        priority: '0.8',
      }));
    } catch (err) {
      console.error('[sitemap.xml] product query failed:', err instanceof Error ? err.message : err);
    }
  }

  const allPages = [...staticPages, ...productPages, ...blogPages];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemapXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
};
