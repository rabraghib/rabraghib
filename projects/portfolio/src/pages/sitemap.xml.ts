import type { APIRoute } from 'astro';
import { routes } from '../data/site';
import { getWork } from '../lib/work';

export const GET: APIRoute = async ({ site }) => {
  const work = await getWork();
  const paths = [routes.home, ...work.map(entry => routes.project(entry.id))];
  const urls = paths
    .map(path => `<url><loc>${new URL(path, site)}</loc></url>`)
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' }
    }
  );
};
