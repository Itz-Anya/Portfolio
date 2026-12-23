<script>
  import Reveal from '../Reveal.svelte';
  import Typewriter from '../Typewriter.svelte';
  import IconTelegram from '../icons/IconTelegram.svelte';
  import styles from './ContactHeader.module.css';
  let { id, title, subtitle } = $props();
</script>

<Reveal className={styles.head}><span class={styles.badge} aria-hidden="true"><IconTelegram size={34} /></span><div class={styles.row}><span class="{styles.line} {styles.lineStart}" aria-hidden="true"></span><h2 {id} class={styles.title}><Typewriter text={title} speed={120} delay={300} caretColor="#d9348a" /></h2><span class="{styles.line} {styles.lineEnd}" aria-hidden="true"></span></div><p class={styles.subtitle}><Typewriter text={subtitle} speed={36} delay={1200} caretColor="#8a2fc9" /></p></Reveal>
