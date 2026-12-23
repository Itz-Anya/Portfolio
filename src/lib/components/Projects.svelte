<script>
  import Reveal from './Reveal.svelte';
  import FeaturedProjects from './projects/FeaturedProjects.svelte';
  import ProjectsHeader from './projects/ProjectsHeader.svelte';
  import styles from './Projects.module.css';
</script>

<section id="projects" class={styles.section} aria-labelledby="projects-title"><ProjectsHeader id="projects-title" eyebrow="Selected work" title="Projects" subtitle="A few things I have built lately" /><div class={styles.wrap}><FeaturedProjects /><Reveal className={styles.more} variant="up" delay={0.1}><a href="/projects" class={styles.button}><span>View all projects</span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg></a></Reveal></div></section>
