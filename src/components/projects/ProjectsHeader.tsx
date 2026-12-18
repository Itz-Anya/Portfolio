import Reveal from "../Reveal";
import Typewriter from "../Typewriter";
import styles from "./ProjectsHeader.module.css";

export default function ProjectsHeader({
  id,
  eyebrow,
  title,
  subtitle,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <Reveal className={styles.head}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          <span className={styles.eyebrowText}>
            <Typewriter text={eyebrow} speed={55} delay={350} caret="none" />
          </span>
        </p>
        <h2 id={id} className={styles.title}>
          <span className={styles.mark}>
            <Typewriter text={title} speed={110} delay={450} caretColor="#d9348a" />
          </span>
        </h2>
        <p className={styles.subtitle}>
          <Typewriter text={subtitle} speed={34} delay={1300} caretColor="#8a2fc9" />
        </p>
      </div>
    </Reveal>
  );
}
