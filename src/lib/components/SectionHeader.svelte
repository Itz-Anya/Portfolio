<script>
  import Reveal from './Reveal.svelte';
  import Typewriter from './Typewriter.svelte';
  import styles from './SectionHeader.module.css';
  let { id, title, subtitle } = $props();
  let n = $derived(Array.from(title).length);
  let words = $derived.by(() => {
    let index = 0;
    return title.split(' ').map((word) => Array.from(word).map((ch) => ({ ch, i: index++ })));
  });
  const color = (i) => `color-mix(in srgb, var(--t-title-a) ${Math.round((1 - (n <= 1 ? 0 : i / (n - 1))) * 100)}%, var(--t-title-c))`;
</script>

<Reveal className={styles.head}><h2 {id} class={styles.title} aria-label={title}>{#each words as letters, w}<span class={styles.word}>{#each letters as { ch, i } (i)}<span class={styles.letter} aria-hidden="true" style="--i:{i};color:{color(i)}">{ch}</span>{/each}{#if w < words.length - 1}<span class={styles.space} aria-hidden="true"></span>{/if}</span>{/each}</h2><p class={styles.subtitle}><Typewriter text={subtitle} speed={42} delay={900} caretColor="#d9348a" /><svg viewBox="0 0 300 14" class={styles.swoosh} aria-hidden="true" preserveAspectRatio="none"><path d="M2 10C60 2 140 2 298 4" fill="none" stroke="#f58ec0" stroke-width="3" stroke-linecap="round" pathLength="1" /></svg></p></Reveal>
