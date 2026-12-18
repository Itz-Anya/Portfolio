import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import SectionLink from "@/components/scroll/SectionLink";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ProjectsHeader from "@/components/projects/ProjectsHeader";
import { projects } from "@/data/projects";
import { SITE_NAME, SITE_URL, jsonLd, pageMetadata } from "@/data/seo";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata(
  "/projects",
  "Projects | Anya Dream World",
  "Everything Ananya has built: web apps, APIs, bots and games, built with TypeScript, Next.js, Node.js and React.",
);

const PROJECTS_JSON_LD = jsonLd({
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

const INTRO =
  "Web apps, APIs, bots and games, everything I have built so far lives here. Tap any box to peek inside, then jump to the live project or its source code.";

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: PROJECTS_JSON_LD }} />
      <div className={styles.blobs} aria-hidden="true">
        <i className={styles.b1} />
        <i className={styles.b2} />
        <i className={styles.b3} />
      </div>

      <div className={styles.bar}>
        <SectionLink section="projects" className={styles.back}>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
            <path
              d="M19 12H6M11 6l-6 6 6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Back home</span>
        </SectionLink>
      </div>

      <ProjectsHeader
        id="all-projects-title"
        eyebrow="The full archive"
        title="All Projects"
        subtitle="Tap a box to open the details"
      />

      <Reveal variant="fade">
        <p className={styles.intro}>{INTRO}</p>
      </Reveal>

      <Reveal>
        <ProjectGrid projects={projects} />
      </Reveal>
    </main>
  );
}
