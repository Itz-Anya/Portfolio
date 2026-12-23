<script>
  import Reveal from './Reveal.svelte';
  import SectionLink from './scroll/SectionLink.svelte';
  import Typewriter from './Typewriter.svelte';
  import styles from './Footer.module.css';
  const links = ['About', 'Skills', 'Projects', 'Contact'];
</script>

<footer class={styles.footer}>
  <Reveal className={styles.inner} variant="fade">
    <img class={styles.logo} src="/images/logo.webp" alt="Anya Dream World" width="96" height="96" loading="lazy" />
    <p class={styles.quote}><Typewriter text="Thanks for stopping by my little corner of the internet." speed={32} delay={400} caretColor="#8a2fc9" /></p>
    <div class={styles.row}>
      <nav class={styles.nav} aria-label="Footer">{#each links as label (label)}<SectionLink section={label.toLowerCase()} className={styles.link}>{label}</SectionLink>{/each}</nav>
      <p class={styles.legal}>© {new Date().getFullYear()} Anya (Ananya). Made with<svg viewBox="0 0 24 24" width="12" height="12" class={styles.heart} aria-label="love" role="img"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 5 6 5c2 0 3.4 1.1 4 2.4h4c.6-1.3 2-2.4 4-2.4 3.3 0 5.1 3.4 3.6 6.8C19.5 16.4 12 21 12 21Z" fill="currentColor" /></svg></p>
    </div>
  </Reveal>
</footer>
