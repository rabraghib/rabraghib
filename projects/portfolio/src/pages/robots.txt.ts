import type { APIRoute } from 'astro';
import { routes } from '../data/site';

export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${new URL(routes.sitemap, site)}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
