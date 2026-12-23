<script>
  import Reveal from '$lib/components/Reveal.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import SectionLink from '$lib/components/scroll/SectionLink.svelte';
  import ProjectGrid from '$lib/components/projects/ProjectGrid.svelte';
  import ProjectsHeader from '$lib/components/projects/ProjectsHeader.svelte';
  import { projects } from '$lib/data/projects.js';
  import { SITE_NAME, SITE_URL, jsonLd } from '$lib/data/seo.js';
  import styles from './page.module.css';
  const ld = jsonLd({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/projects#page`,
      url: `${SITE_URL}/projects`,
      name: "Projects | Anya Dream World",
      description: "Everything Ananya has built: web apps, APIs, bots and games.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      author: { "@id": `${SITE_URL}/#person` },
      breadcrumb: { "@id": `${SITE_URL}/projects#breadcrumb` },
      mainEntity: { "@id": `${SITE_URL}/projects#list` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/projects#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/projects#list`,
      name: `Projects by ${SITE_NAME}`,
      numberOfItems: projects.length,
      itemListElement: projects.map((project, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          keywords: project.tags.join(", "),
          author: { "@id": `${SITE_URL}/#person` },
          ...(project.liveUrl ? { url: project.liveUrl } : {}),
          ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
        },
      })),
    },
  ],
});
</script>

<Seo path="/projects" title="Projects | Anya Dream World" description="Everything Ananya has built: web apps, APIs, bots and games, built with TypeScript, Next.js, Node.js and React." />

<main class={styles.page}>
  {@html `<script type="application/ld+json">${ld}</` + 'script>'}
  <div class={styles.blobs} aria-hidden="true"><i class={styles.b1}></i><i class={styles.b2}></i><i class={styles.b3}></i></div>
  <div class={styles.bar}><SectionLink section="projects" className={styles.back}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M19 12H6M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg><span>Back home</span></SectionLink></div>
  <ProjectsHeader id="all-projects-title" eyebrow="The full archive" title="All Projects" subtitle="Tap a box to open the details" />
  <Reveal variant="fade"><p class={styles.intro}>Web apps, APIs, bots and games, everything I have built so far lives here. Tap any box to peek inside, then jump to the live project or its source code.</p></Reveal>
  <Reveal><ProjectGrid {projects} /></Reveal>
</main>
