<script>
  import HeroAvatar from './hero/HeroAvatar.svelte';
  import Typewriter from './Typewriter.svelte';
  import styles from './Hero.module.css';
  import HeroChips from './hero/HeroChips.svelte';
  const highlights = [
    { label: 'Web Developer', icon: 'code', note: 'Tiny websites, TypeScript experiments and layouts I keep promising not to redesign again.', action: { label: 'See my projects', section: 'projects' } },
    { label: 'Open Source Enthusiast', icon: 'orbit', note: 'The code behind my projects lives on GitHub, come take a look.', action: { label: 'Open my GitHub', href: 'https://github.com/Itz-Anya', external: true } },
    { label: 'Manga & Anime Lover', icon: 'book', note: 'Pink skies, sakura petals and a bit of anime magic. That is the mood of this whole page.', action: { label: 'Read about me', section: 'about' } }
  ];
  const stars = Array.from({ length: 36 }, (_, i) => ({
    x: (i * 29 + (i % 5) * 7 + 3) % 99,
    size: 4 + ((i * 7) % 5),
    dur: 9 + ((i * 11) % 9),
    delay: -((i * 13) % 17),
    sway: (i % 2 ? 1 : -1) * (14 + ((i * 5) % 26)),
    glow: 0.55 + ((i * 3) % 5) * 0.1,
    twinkle: 3 + ((i * 7) % 4)
  }));
</script>

<section class={styles.hero} aria-label="Introduction">
  <picture class={styles.bgPicture}><img class={styles.bg} src="/images/bg-desktop.webp" alt="" fetchpriority="high" decoding="async" /></picture>
  <picture class="{styles.bgPicture} {styles.bgNight}" aria-hidden="true"><img class={styles.bg} src="/images/bg-night-desktop.webp" alt="" loading="lazy" decoding="async" /></picture>
  <div class={styles.veil} aria-hidden="true"></div>
  <div class={styles.petals} aria-hidden="true">{#each { length: 10 }, i}<span class={styles.petal} style="left: {(i * 37 + 5) % 95}%; animation-delay: {i * 0.9}s"></span>{/each}</div>
  <div class={styles.starLayer} aria-hidden="true">{#each stars as s}<span class={styles.fallingStar} style="--x:{s.x}%;--s:{s.size}px;--dur:{s.dur}s;--delay:{s.delay}s;--sway:{s.sway}px;--o:{s.glow};--tw:{s.twinkle}s"></span>{/each}</div>
  <div class={styles.content}>
    <HeroAvatar alt="Ananya's profile picture" />
    <div class={styles.info}>
      <div class={styles.titleWrap}>
        {#each [styles.sparkleA, styles.sparkleB, styles.sparkleC] as extra}<svg class="{styles.sparkle} {extra}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1C12.8 8 16 11.2 23 12 16 12.8 12.8 16 12 23 11.2 16 8 12.8 1 12 8 11.2 11.2 8 12 1Z" fill="currentColor" /></svg>{/each}
        <h1 class={styles.title}>Anya</h1>
      </div>
      <p class="{styles.tagline} {styles.rise}" style="animation-delay: 1.6s"><Typewriter text="Developer • Student • Anime Lover" speed={70} delay={1700} caret="always" caretColor="#7c3aed" /></p>
      <HeroChips items={highlights} delay={2} />
    </div>
  </div>
</section>
