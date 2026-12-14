import type { APIRoute } from 'astro';
import { renderFeed } from '../lib/feed';

export const GET: APIRoute = async ({ site }) =>
  new Response(await renderFeed(site!), { headers: { 'Content-Type': 'application/rss+xml' } });
