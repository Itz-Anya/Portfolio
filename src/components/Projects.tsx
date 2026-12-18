import Link from "next/link";
import Reveal from "./Reveal";
import { ArrowRight } from "./projects/Arrow";
import FeaturedProjects from "./projects/FeaturedProjects";
import ProjectsHeader from "./projects/ProjectsHeader";
import styles from "./Projects.module.css";

const EYEBROW = "Selected work";
const TITLE = "Projects";
const SUBTITLE = "A few things I have built lately";

export default function Projects() {
  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <ProjectsHeader id="projects-title" eyebrow={EYEBROW} title={TITLE} subtitle={SUBTITLE} />

      <div className={styles.wrap}>
        <FeaturedProjects />

        <Reveal className={styles.more} variant="up" delay={0.1}>
          <Link href="/projects" className={styles.button}>
            <span>View all projects</span>
            <ArrowRight />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
