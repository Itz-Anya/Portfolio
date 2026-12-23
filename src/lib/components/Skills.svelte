<script>
  import Reveal from './Reveal.svelte';
  import SectionHeader from './SectionHeader.svelte';
  import SkillsScene from './skills/SkillsScene.svelte';
  import styles from './Skills.module.css';
</script>

<section id="skills" class={styles.section} aria-labelledby="skills-title"><SectionHeader id="skills-title" title="Tech Skills" subtitle="The tools and technologies I orbit around" /><Reveal variant="zoom"><SkillsScene /></Reveal></section>
