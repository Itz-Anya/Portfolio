<script>
  import '../app.css';
  import ThemeToggle from '$lib/components/theme/ThemeToggle.svelte';
  import ScrollProgress from '$lib/components/scroll/ScrollProgress.svelte';
  import UrlCleaner from '$lib/components/scroll/UrlCleaner.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import BackToTop from '$lib/components/scroll/BackToTop.svelte';
  import { CONTACTS } from '$lib/components/contact/contactData.js';
  import { AUTHOR, KEYWORDS, PREVIEW, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, jsonLd } from '$lib/data/seo.js';
  let { data, children } = $props();
  const NAV = [
  { name: "About", url: `${SITE_URL}/#about` },
  { name: "Skills", url: `${SITE_URL}/#skills` },
  { name: "Projects", url: `${SITE_URL}/projects` },
  { name: "Contact", url: `${SITE_URL}/#contact` },
];

const JSON_LD = jsonLd({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Ananya",
      alternateName: ["Anya", "Itz-Anya"],
      url: SITE_URL,
      image: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.webp`, width: 512, height: 512 },
      jobTitle: "Web Developer",
      description: SITE_DESCRIPTION,
      homeLocation: {
        "@type": "Place",
        name: "Karnataka, India",
        address: { "@type": "PostalAddress", addressRegion: "Karnataka", addressCountry: "IN" },
      },
      nationality: { "@type": "Country", name: "India" },
      knowsLanguage: "en",
      knowsAbout: ["TypeScript", "JavaScript", "Next.js", "Node.js", "React", "Backend development", "Web development", "Open source"],
      sameAs: CONTACTS.filter((c) => c.external).map((c) => c.href),
      mainEntityOfPage: { "@id": `${SITE_URL}/#profile` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: ["Anya Portfolio", "Itz-Anya"],
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      primaryImageOfPage: { "@type": "ImageObject", url: PREVIEW.url, width: PREVIEW.width, height: PREVIEW.height },
      breadcrumb: { "@id": `${SITE_URL}/#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/#breadcrumb`,
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }],
    },
    ...NAV.map((item) => ({
      "@type": "SiteNavigationElement",
      "@id": `${item.url}#nav`,
      name: item.name,
      url: item.url,
    })),
  ],
});
</script>

<ThemeToggle />
<ScrollProgress />
<UrlCleaner />
{@render children()}
<Footer />
<BackToTop />

<svelte:head>
  <meta name="application-name" content={SITE_NAME} />
  <link rel="author" href={SITE_URL} />
  <meta name="author" content={AUTHOR} />
  <meta name="creator" content={AUTHOR} />
  <meta name="publisher" content={AUTHOR} />
  <meta name="keywords" content={KEYWORDS.join(',')} />
  {#if data.google}<meta name="google-site-verification" content={data.google} />{/if}
  {#if data.bing}<meta name="msvalidate.01" content={data.bing} />{/if}
  {@html `<script type="application/ld+json">${JSON_LD}</` + 'script>'}
</svelte:head>
