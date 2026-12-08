import type { CSSProperties } from "react";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";
import styles from "./SectionHeader.module.css";

const letterColor = (i: number, n: number) => {
  const t = n <= 1 ? 0 : i / (n - 1);
  const from = Math.round((1 - t) * 100);
  return `color-mix(in srgb, var(--t-title-a) ${from}%, var(--t-title-c))`;
};

export default function SectionHeader({
  id,
  title,
  subtitle,
}: {
  id: string;
  title: string;
  subtitle: string;
}) {
  const chars = Array.from(title);
  let index = 0;
  const words = title.split(" ").map((word) =>
    Array.from(word).map((ch) => ({ ch, i: index++ })),
  );

  return (
    <Reveal className={styles.head}>
      <h2 id={id} className={styles.title} aria-label={title}>
        {words.map((letters, w) => (
          <span key={w} className={styles.word}>
            {letters.map(({ ch, i }) => (
              <span
                key={i}
                className={styles.letter}
                aria-hidden="true"
                style={{ "--i": i, color: letterColor(i, chars.length) } as CSSProperties}
              >
                {ch}
              </span>
            ))}
            {w < words.length - 1 && <span className={styles.space} aria-hidden="true" />}
          </span>
        ))}
      </h2>

      <p className={styles.subtitle}>
        <Typewriter text={subtitle} speed={42} delay={900} caretColor="#d9348a" />
        <svg viewBox="0 0 300 14" className={styles.swoosh} aria-hidden="true" preserveAspectRatio="none">
          <path
            d="M2 10C60 2 140 2 298 4"
            fill="none"
            stroke="#f58ec0"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="1"
          />
        </svg>
      </p>
    </Reveal>
  );
}
