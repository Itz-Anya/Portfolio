import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from '$lib/data/seo.js';

export const prerender = true;
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"><url><loc>${SITE_URL}/</loc><image:image><image:loc>${SITE_URL}/preview.jpg</image:loc></image:image><lastmod>${new Date().toISOString()}</lastmod><changefreq>monthly</changefreq><priority>1</priority></url><url><loc>${SITE_URL}/projects</loc><lastmod>${new Date().toISOString()}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url></urlset>`, { headers: { 'Content-Type': 'application/xml' } });
