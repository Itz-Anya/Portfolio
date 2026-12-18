import Image from "next/image";
import type { CSSProperties } from "react";
import AboutFacts, { type Fact } from "./about/AboutFacts";
import { IconChill, IconHeart } from "./icons/AnimatedIcons";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";
import styles from "./About.module.css";

const INFO: Fact[] = [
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

function Sparkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 1C12.8 8 16 11.2 23 12 16 12.8 12.8 16 12 23 11.2 16 8 12.8 1 12 8 11.2 11.2 8 12 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Blossom({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-20 -20 40 40" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((r) => (
        <path
          key={r}
          transform={`rotate(${r})`}
          d="M0 -2C-9 -8 -8 -18 0 -17 8 -18 9 -8 0 -2Z"
          fill="#ffd1e6"
          stroke="#f08ab8"
          strokeWidth="0.8"
        />
      ))}
      <circle r="2.6" fill="#ffb347" />
    </svg>
  );
}

const PETALS: [number, number, number, number, number][] = [
  [84, 22, 0, 7.5, 1],
  [66, 40, 2.6, 8.5, 0.8],
  [48, 60, 4.8, 9, 0.9],
  [80, 62, 1.4, 8, 0.7],
];

function Petal({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="-10 -10 20 20" aria-hidden="true">
      <path d="M0 -8C-7 -4 -6 6 0 8 6 6 7 -4 0 -8Z" fill="#ffc2de" stroke="#f08ab8" strokeWidth="0.8" />
    </svg>
  );
}

function Branch({ side }: { side: "left" | "right" }) {
  return (
    <div className={`${styles.branch} ${side === "left" ? styles.branchLeft : ""}`} aria-hidden="true">
      <div className={styles.branchSway}>
        <svg viewBox="0 0 220 120" className={styles.branchSvg}>
          <path
            d="M222 18C190 24 160 34 132 58 112 74 96 84 78 100"
            fill="none"
            stroke="#6b3a4f"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M170 38C166 56 170 70 182 84"
            fill="none"
            stroke="#6b3a4f"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <Blossom className={`${styles.bl} ${styles.bl1}`} />
        <Blossom className={`${styles.bl} ${styles.bl2}`} />
        <Blossom className={`${styles.bl} ${styles.bl3}`} />
        <Blossom className={`${styles.bl} ${styles.bl4}`} />
      </div>
      {PETALS.map(([left, top, delay, dur, size], i) => (
        <Petal
          key={i}
          className={styles.petal}
          style={
            {
              left: `${left}%`,
              top: `${top}%`,
              "--delay": `${delay + (side === "left" ? 1.7 : 0)}s`,
              "--dur": `${dur}s`,
              "--size": size,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <Reveal variant="up">
        <div className={styles.card}>

          <Branch side="right" />
          <Branch side="left" />

          <div className={styles.top}>

            <header className={styles.header}>
              <div className={styles.titleRow}>
                <svg className={styles.heart} viewBox="0 0 90 80" aria-hidden="true">
                  <path
                    d="M52 58C30 40 28 18 42 12 50 9 56 16 56 22 56 16 64 8 74 14 86 22 78 44 52 58Z"
                    fill="none"
                    stroke="#b2479a"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 52C20 40 40 52 52 58"
                    fill="none"
                    stroke="#b2479a"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                <h2 id="about-title" className={styles.title}>
                  <Typewriter text="About Me" speed={130} delay={500} caretColor="#e0479e" />
                </h2>
                <Sparkle className={`${styles.spark} ${styles.spark1}`} />
                <Sparkle className={`${styles.spark} ${styles.spark2}`} />
              </div>
              <p className={styles.subtitle}>
                <Typewriter text="Get to know a little about me!" speed={42} delay={1300} caretColor="#8a2fc9" />
                <svg viewBox="0 0 300 14" className={styles.swoosh} aria-hidden="true">
                  <path
                    d="M2 10C60 2 140 2 298 4"
                    fill="none"
                    stroke="#f58ec0"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </p>
            </header>

            <div className={styles.flow}>
              <div className={styles.art}>
                <div className={styles.codeWin} aria-hidden="true">
                  <div className={styles.codeDots}>
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className={styles.codeBody}>
                    <span className={styles.codeLines}>
                      <b />
                      <b />
                      <b />
                      <b />
                    </span>
                    <span className={styles.codeTag}>&lt;/&gt;</span>
                  </div>
                </div>
                <Image
                  className={styles.girl}
                  src="/images/anime-girl.webp"
                  alt="Illustration of an anime girl with a high ponytail and pink glasses, resting her chin on her hand"
                  width={1000}
                  height={1000}
                  sizes="(max-width: 767px) 46vw, (max-width: 1100px) 44vw, 520px"
                />
                <div className={styles.desk} aria-hidden="true" />
              </div>

              <div className={styles.bio}>
                <p className={styles.lead}>
                  Hey there! I’m <strong className={styles.nameHi}>Anya</strong> (Ananya if you’re being
                  formal), a 17-year-old student from{" "}
                  <strong className={styles.pink}>Karnataka, India</strong>, who somehow ended up
                  spending more time in a code editor than in textbooks.
                </p>
                <p>
                  I’m mostly chill and, let’s be honest, <strong>professionally lazy</strong>{" "}
                  <IconChill size={22} />. But the moment an idea sounds fun, I’ll{" "}
                  <strong>disappear into it for hours</strong>.
                </p>
                <p>
                  I mostly work in <strong className={styles.purple}>TypeScript</strong>, building with <strong>Next.js</strong>, <strong>Node.js</strong> and{" "}
                  <strong>React</strong> (yes, even good old CRA). I love turning a small idea into a
                  clean, fast and pretty website.
                </p>
                <p>
                  Right now I’m learning my way into{" "}
                  <strong className={styles.purple}>backend development</strong>, one broken build at a
                  time. When I’m not coding, I’m deep in{" "}
                  <strong className={styles.pink}>anime and manga</strong>, which is why this whole
                  place looks like a pink-sky daydream. <IconHeart size={20} />
                </p>
                <p>
                  Got an idea, or just want to say hi? My door is always open, head over to the{" "}
                  <strong>Contact</strong> section.
                </p>
              </div>
            </div>
          </div>

          <AboutFacts facts={INFO} />
        </div>
      </Reveal>
    </section>
  );
}
