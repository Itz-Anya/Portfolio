<script>
  import AboutFacts from './about/AboutFacts.svelte';
  import IconChill from './icons/IconChill.svelte';
  import IconHeart from './icons/IconHeart.svelte';
  import Reveal from './Reveal.svelte';
  import Typewriter from './Typewriter.svelte';
  import styles from './About.module.css';
  const INFO = [
  { label: "Name", value: "Ananya", icon: "user", tone: "pink", note: "Most people just call me Anya." },
  { label: "Age", value: "17", icon: "cake", tone: "pink", note: "Still learning something new every day, one broken build at a time." },
  { label: "Currently", value: "High School Student", icon: "cap", tone: "plum", note: "Spending more time in a code editor than in textbooks, if I'm honest." },
  {
    label: "Based in",
    value: "Karnataka, India",
    icon: "pin",
    tone: "pink",
    note: "You can spot my home town on the 3D Earth in the Contact section.",
    action: { label: "See the Earth", section: "contact" },
  },
];
  const PETALS = [
  [84, 22, 0, 7.5, 1],
  [66, 40, 2.6, 8.5, 0.8],
  [48, 60, 4.8, 9, 0.9],
  [80, 62, 1.4, 8, 0.7],
];
</script>

{#snippet Sparkle({ className })}<svg class={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1C12.8 8 16 11.2 23 12 16 12.8 12.8 16 12 23 11.2 16 8 12.8 1 12 8 11.2 11.2 8 12 1Z" fill="currentColor" /></svg>{/snippet}
{#snippet Blossom({ className })}<svg class={className} viewBox="-20 -20 40 40" aria-hidden="true">{#each [0, 72, 144, 216, 288] as r}<path transform={`rotate(${r})`} d="M0 -2C-9 -8 -8 -18 0 -17 8 -18 9 -8 0 -2Z" fill="#ffd1e6" stroke="#f08ab8" stroke-width="0.8" />{/each}<circle r="2.6" fill="#ffb347" /></svg>{/snippet}
{#snippet Petal({ className, style })}<svg class={className} style={style} viewBox="-10 -10 20 20" aria-hidden="true"><path d="M0 -8C-7 -4 -6 6 0 8 6 6 7 -4 0 -8Z" fill="#ffc2de" stroke="#f08ab8" stroke-width="0.8" /></svg>{/snippet}
{#snippet Branch({ side })}<div class={`${styles.branch} ${side === "left" ? styles.branchLeft : ""}`} aria-hidden="true"><div class={styles.branchSway}><svg viewBox="0 0 220 120" class={styles.branchSvg}><path d="M222 18C190 24 160 34 132 58 112 74 96 84 78 100" fill="none" stroke="#6b3a4f" stroke-width="5" stroke-linecap="round" /><path d="M170 38C166 56 170 70 182 84" fill="none" stroke="#6b3a4f" stroke-width="3" stroke-linecap="round" /></svg>{@render Blossom({className: `${styles.bl} ${styles.bl1}`})}{@render Blossom({className: `${styles.bl} ${styles.bl2}`})}{@render Blossom({className: `${styles.bl} ${styles.bl3}`})}{@render Blossom({className: `${styles.bl} ${styles.bl4}`})}</div>{#each PETALS as [left, top, delay, dur, size], i}{@render Petal({className: styles.petal, style: `left:${left}%;top:${top}%;--delay:${delay + (side === "left" ? 1.7 : 0)}s;--dur:${dur}s;--size:${size}`})}{/each}</div>{/snippet}

<section id="about" class={styles.section} aria-labelledby="about-title"><Reveal variant="up"><div class={styles.card}>{@render Branch({side: "right"})}{@render Branch({side: "left"})}<div class={styles.top}><header class={styles.header}><div class={styles.titleRow}><svg class={styles.heart} viewBox="0 0 90 80" aria-hidden="true"><path d="M52 58C30 40 28 18 42 12 50 9 56 16 56 22 56 16 64 8 74 14 86 22 78 44 52 58Z" fill="none" stroke="#b2479a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M8 52C20 40 40 52 52 58" fill="none" stroke="#b2479a" stroke-width="3" stroke-linecap="round" /></svg><h2 id="about-title" class={styles.title}><Typewriter text="About Me" speed={130} delay={500} caretColor="#e0479e" /></h2>{@render Sparkle({className: `${styles.spark} ${styles.spark1}`})}{@render Sparkle({className: `${styles.spark} ${styles.spark2}`})}</div><p class={styles.subtitle}><Typewriter text="Get to know a little about me!" speed={42} delay={1300} caretColor="#8a2fc9" /><svg viewBox="0 0 300 14" class={styles.swoosh} aria-hidden="true"><path d="M2 10C60 2 140 2 298 4" fill="none" stroke="#f58ec0" stroke-width="3" stroke-linecap="round" /></svg></p></header><div class={styles.flow}><div class={styles.art}><div class={styles.codeWin} aria-hidden="true"><div class={styles.codeDots}><i></i><i></i><i></i></div><div class={styles.codeBody}><span class={styles.codeLines}><b></b><b></b><b></b><b></b></span><span class={styles.codeTag}>&lt;/&gt;</span></div></div><img class={styles.girl} src="/images/anime-girl.webp" alt="Illustration of an anime girl with a high ponytail and pink glasses, resting her chin on her hand" width={1000} height={1000} sizes="(max-width: 767px) 46vw, (max-width: 1100px) 44vw, 520px" loading="lazy" decoding="async" /><div class={styles.desk} aria-hidden="true"></div></div><div class={styles.bio}><p class={styles.lead}>Hey there! I’m <strong class={styles.nameHi}>Anya</strong> (Ananya if you’re being formal), a 17-year-old student from <strong class={styles.pink}>Karnataka, India</strong>, who somehow ended up spending more time in a code editor than in textbooks.</p><p>I’m mostly chill and, let’s be honest, <strong>professionally lazy</strong> <IconChill size={22} />. But the moment an idea sounds fun, I’ll <strong>disappear into it for hours</strong>.</p><p>I mostly work in <strong class={styles.purple}>TypeScript</strong>, building with <strong>Next.js</strong>, <strong>Node.js</strong> and <strong>React</strong> (yes, even good old CRA). I love turning a small idea into a clean, fast and pretty website.</p><p>Right now I’m learning my way into <strong class={styles.purple}>backend development</strong>, one broken build at a time. When I’m not coding, I’m deep in <strong class={styles.pink}>anime and manga</strong>, which is why this whole place looks like a pink-sky daydream. <IconHeart size={20} /></p><p>Got an idea, or just want to say hi? My door is always open, head over to the <strong>Contact</strong> section.</p></div></div></div><AboutFacts facts={INFO} /></div></Reveal></section>
