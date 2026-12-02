import type { APIRoute } from 'astro';

// Crawling stays allowed before launch too: search engines must read a page to see its noindex.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`);
