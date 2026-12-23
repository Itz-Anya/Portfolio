import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from '$lib/data/seo.js';

export const prerender = true;
export const GET = () => new Response(JSON.stringify({
    name: SITE_TITLE,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fff0fa",
    theme_color: "#5aa7f5",
    lang: "en",
    categories: ["portfolio", "technology", "developer"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  }), { headers: { 'Content-Type': 'application/manifest+json' } });
