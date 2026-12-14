import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPosts } from '../lib/posts';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const pages = await getCollection('pages');
  const urls = [
    { path: '/', date: posts[0]?.data.date },
    ...pages.map((page) => ({ path: `/${page.id}/`, date: undefined })),
    ...posts.map((post) => ({ path: `/${post.id}/`, date: post.data.date })),
    ...[...new Set(posts.map((post) => post.data.author))].map((slug) => ({ path: `/author/${slug}/`, date: undefined })),
  ];
  const body = urls
    .map(({ path, date }) => {
      const lastmod = date ? `<lastmod>${date.toISOString()}</lastmod>` : '';
      return `  <url><loc>${new URL(path, site)}</loc>${lastmod}</url>`;
    })
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
