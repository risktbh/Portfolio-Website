import { FaEnvelope, FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import useInView from "../hooks/useInView";
import AIAssistantButton from "./AIAssistantButton";
import BackToTop from "./BackToTop";
import LocationDisplay from "./LocationDisplay";
import styles from "./Contact.module.css";

const email = "mardiantoriski5@gmail.com";
const profiles = [
  { name: "WhatsApp", href: "https://wa.me/6281575774233", icon: <FaWhatsapp aria-hidden="true" /> },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/riski-m", icon: <FaLinkedinIn aria-hidden="true" /> },
  { name: "GitHub", href: "https://github.com/risktbh", icon: <FaGithub aria-hidden="true" /> },
];

export default function Contact() {
  const [sectionRef, visible] = useInView({ margin: "0px 0px -48px" });

  return (
    <section ref={sectionRef} id="contact" aria-labelledby="contact-title" className={styles.section}>
      <div className={styles.content}>
        <header className={styles.intro}>
          <div>
            <h2 id="contact-title">Contact</h2>
            <p>
              I welcome inquiries about new opportunities and would be pleased
              to discuss how we might work together.
            </p>
          </div>
          <ul className={styles.profiles}>
            {profiles.map(({ name, href, icon }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer">{icon}{name}</a>
              </li>
            ))}
            <li><a href={`mailto:${email}`}><FaEnvelope aria-hidden="true" />Email</a></li>
          </ul>
        </header>

        <LocationDisplay visible={visible} />

        <dl className={styles.details}>
          <div>
            <dt>Work preference</dt>
            <dd>Remote, hybrid, or on-site</dd>
          </div>
          <div>
            <dt>Employment type</dt>
            <dd>Full-time, freelance, or contract</dd>
          </div>
        </dl>
      </div>
      <footer className={styles.footer} data-docked={visible}>
        <p>© {new Date().getFullYear()} Riski Mardianto</p>
        <div className={styles.shortcuts}>
          <BackToTop className={styles.shortcut} />
          <AIAssistantButton className={styles.shortcut} />
        </div>
      </footer>
    </section>
  );
}
