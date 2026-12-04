import type { APIRoute } from 'astro';
import { locales, privacyPaths, projectPaths, routes, type Paths } from '../i18n/routes';
import { getProjects } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  const projects = await getProjects('en');
  const pages: Paths[] = [
    ...Object.values(routes),
    privacyPaths,
    ...projects.map(({ entry }) => projectPaths(entry.id)),
  ];

  const urls = pages.flatMap((paths) => {
    const alternates = locales
      .map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${absolute(paths[l])}"/>`)
      .join('');
    return locales.map((l) => `<url><loc>${absolute(paths[l])}</loc>${alternates}</url>`);
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
