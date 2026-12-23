<script>
  import Reveal from '../Reveal.svelte';
  import Typewriter from '../Typewriter.svelte';
  import styles from './ProjectsHeader.module.css';
  let { id, eyebrow, title, subtitle } = $props();
</script>

<Reveal className={styles.head}><div class={styles.copy}><p class={styles.eyebrow}><span class={styles.rule} aria-hidden="true"></span><span class={styles.eyebrowText}><Typewriter text={eyebrow} speed={55} delay={350} caret="none" /></span></p><h2 {id} class={styles.title}><span class={styles.mark}><Typewriter text={title} speed={110} delay={450} caretColor="#d9348a" /></span></h2><p class={styles.subtitle}><Typewriter text={subtitle} speed={34} delay={1300} caretColor="#8a2fc9" /></p></div></Reveal>
