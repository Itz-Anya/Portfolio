import type { CSSProperties } from "react";
import HeroAvatar from "./hero/HeroAvatar";
import HeroChips, { type Highlight } from "./hero/HeroChips";
import Typewriter from "./Typewriter";
import styles from "./Hero.module.css";

const NICKNAME = "Anya";
const PFP_ALT = "Ananya's profile picture";
const TAGLINE = "Developer • Student • Anime Lover";

const HIGHLIGHTS: Highlight[] = [
  {
    label: "Web Developer",
    icon: "code",
    note: "Tiny websites, TypeScript experiments and layouts I keep promising not to redesign again.",
    action: { label: "See my projects", section: "projects" },
  },
  {
    label: "Open Source Enthusiast",
    icon: "orbit",
    note: "The code behind my projects lives on GitHub, come take a look.",
    action: { label: "Open my GitHub", href: "https://github.com/Itz-Anya", external: true },
  },
  {
    label: "Manga & Anime Lover",
    icon: "book",
    note: "Pink skies, sakura petals and a bit of anime magic. That is the mood of this whole page.",
    action: { label: "Read about me", section: "about" },
  },
];

const STAR_COUNT = 36;
const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
  x: (i * 29 + (i % 5) * 7 + 3) % 99,
  size: 4 + ((i * 7) % 5),
  dur: 9 + ((i * 11) % 9),
  delay: -((i * 13) % 17),
  sway: (i % 2 ? 1 : -1) * (14 + ((i * 5) % 26)),
  glow: 0.55 + ((i * 3) % 5) * 0.1,
  twinkle: 3 + ((i * 7) % 4),
}));

function Sparkle({ className }: { className: string }) {
  return (
    <svg className={`${styles.sparkle} ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 1C12.8 8 16 11.2 23 12 16 12.8 12.8 16 12 23 11.2 16 8 12.8 1 12 8 11.2 11.2 8 12 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Introduction">
      <picture className={styles.bgPicture}>
        <img className={styles.bg} src="/images/bg-desktop.webp" alt="" fetchPriority="high" decoding="async" />
      </picture>

      <picture className={`${styles.bgPicture} ${styles.bgNight}`} aria-hidden="true">
        <img className={styles.bg} src="/images/bg-night-desktop.webp" alt="" loading="lazy" decoding="async" />
      </picture>
      <div className={styles.veil} aria-hidden="true" />

      <div className={styles.petals} aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className={styles.petal}
            style={{ left: `${(i * 37 + 5) % 95}%`, animationDelay: `${i * 0.9}s` }}
          />
        ))}
      </div>

      <div className={styles.starLayer} aria-hidden="true">
        {stars.map((star, i) => (
          <span
            key={i}
            className={styles.fallingStar}
            style={
              {
                "--x": `${star.x}%`,
                "--s": `${star.size}px`,
                "--dur": `${star.dur}s`,
                "--delay": `${star.delay}s`,
                "--sway": `${star.sway}px`,
                "--o": star.glow,
                "--tw": `${star.twinkle}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className={styles.content}>
        <HeroAvatar alt={PFP_ALT} />

        <div className={styles.info}>
          <div className={styles.titleWrap}>
            <Sparkle className={styles.sparkleA} />
            <Sparkle className={styles.sparkleB} />
            <Sparkle className={styles.sparkleC} />
            <h1 className={styles.title}>{NICKNAME}</h1>
          </div>

          <p className={`${styles.tagline} ${styles.rise}`} style={{ animationDelay: "1.6s" }}>
            <Typewriter text={TAGLINE} speed={70} delay={1700} caret="always" caretColor="#7c3aed" />
          </p>

          <HeroChips items={HIGHLIGHTS} delay={2} />
        </div>
      </div>
    </section>
  );
}
