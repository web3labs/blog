// Ghost served the feed at /rss/. Existing subscribers still poll that address, and GitHub Pages
// cannot redirect them, so the same XML is published there too.
import type { APIRoute } from 'astro';
import { renderFeed } from '../../lib/feed';

export const GET: APIRoute = async ({ site }) => new Response(await renderFeed(site!));
