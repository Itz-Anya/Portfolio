import Reveal from "./Reveal";
import SectionLink from "./scroll/SectionLink";
import Typewriter from "./Typewriter";
import styles from "./Footer.module.css";

const QUOTE = "Thanks for stopping by my little corner of the internet.";
const OWNER = "Anya (Ananya)";
const LINKS = [
  { section: "about", label: "About" },
  { section: "skills", label: "Skills" },
  { section: "projects", label: "Projects" },
  { section: "contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Reveal className={styles.inner} variant="fade">
        <img className={styles.logo} src="/images/logo.webp" alt="Anya Dream World" width={96} height={96} loading="lazy" />
        <p className={styles.quote}>
          <Typewriter text={QUOTE} speed={32} delay={400} caretColor="#8a2fc9" />
        </p>

        <div className={styles.row}>
          <nav className={styles.nav} aria-label="Footer">
            {LINKS.map((link) => (
              <SectionLink key={link.section} section={link.section} className={styles.link}>
                {link.label}
              </SectionLink>
            ))}
          </nav>

          <p className={styles.legal}>
            © {new Date().getFullYear()} {OWNER}. Made with
            <svg viewBox="0 0 24 24" width="12" height="12" className={styles.heart} aria-label="love" role="img">
              <path
                d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 5 6 5c2 0 3.4 1.1 4 2.4h4c.6-1.3 2-2.4 4-2.4 3.3 0 5.1 3.4 3.6 6.8C19.5 16.4 12 21 12 21Z"
                fill="currentColor"
              />
            </svg>
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
