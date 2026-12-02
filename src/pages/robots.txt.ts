import type { APIRoute } from 'astro';

// Served as an endpoint rather than a file in `public/` so the Sitemap line
// follows `site` (SITE_URL at build time) instead of a hard-coded host.
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://keinan-portfolio.pages.dev');
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${new URL('sitemap-index.xml', origin).toString()}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
