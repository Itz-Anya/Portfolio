import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import SkillsScene from "./skills/SkillsScene";
import styles from "./Skills.module.css";

const TITLE = "Tech Skills";
const SUBTITLE = "The tools and technologies I orbit around";

export default function Skills() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <SectionHeader id="skills-title" title={TITLE} subtitle={SUBTITLE} />
      <Reveal variant="zoom">
        <SkillsScene />
      </Reveal>
    </section>
  );
}
