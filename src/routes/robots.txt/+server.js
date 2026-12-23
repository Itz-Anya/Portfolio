import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from '$lib/data/seo.js';

export const prerender = true;
export const GET = () => new Response(`User-Agent: *\nAllow: /\n\nHost: ${SITE_URL}\nSitemap: ${SITE_URL}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain' } });
