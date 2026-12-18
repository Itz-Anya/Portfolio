import ContactBoard from "./contact/ContactBoard";
import ContactHeader from "./contact/ContactHeader";
import styles from "./Contact.module.css";

const TITLE = "Contact";
const SUBTITLE = "Say hi from anywhere on the planet";

export default function Contact() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <ContactBoard header={<ContactHeader id="contact-title" title={TITLE} subtitle={SUBTITLE} />} />
    </section>
  );
}
