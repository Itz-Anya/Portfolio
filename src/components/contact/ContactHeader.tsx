import Reveal from "../Reveal";
import Typewriter from "../Typewriter";
import { IconTelegram } from "../icons/AnimatedIcons";
import styles from "./ContactHeader.module.css";

export default function ContactHeader({ id, title, subtitle }: { id: string; title: string; subtitle: string }) {
  return (
    <Reveal className={styles.head}>
      <span className={styles.badge} aria-hidden="true">
        <IconTelegram size={34} />
      </span>

      <div className={styles.row}>
        <span className={`${styles.line} ${styles.lineStart}`} aria-hidden="true" />
        <h2 id={id} className={styles.title}>
          <Typewriter text={title} speed={120} delay={300} caretColor="#d9348a" />
        </h2>
        <span className={`${styles.line} ${styles.lineEnd}`} aria-hidden="true" />
      </div>

      <p className={styles.subtitle}>
        <Typewriter text={subtitle} speed={36} delay={1200} caretColor="#8a2fc9" />
      </p>
    </Reveal>
  );
}
