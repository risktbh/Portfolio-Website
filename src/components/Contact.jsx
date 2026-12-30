import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { LuArrowLeftRight, LuBuilding2, LuClock3, LuFilePenLine, LuLaptop, LuPenTool } from "react-icons/lu";
import useInView from "../hooks/useInView";
import AIAssistantButton from "./AIAssistantButton";
import BackToTop from "./BackToTop";
import LocationDisplay from "./LocationDisplay";
import styles from "./Contact.module.css";

function GmailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285f4" d="M0 7.64v11.72C0 20.27.73 21 1.64 21h3.81v-9.27Z" />
      <path fill="#34a853" d="M24 7.64v11.72c0 .91-.73 1.64-1.64 1.64h-3.81v-9.27Z" />
      <path fill="#ea4335" d="M5.45 4.64 12 9.55l6.55-4.91v7.09L12 16.64l-6.55-4.91Z" />
      <path fill="#c5221f" d="M0 5.46C0 3.43 2.31 2.28 3.93 3.49l1.52 1.15v7.09L0 7.64Z" />
      <path fill="#fbbc04" d="M24 5.46c0-2.03-2.31-3.18-3.93-1.97l-1.52 1.15v7.09L24 7.64Z" />
    </svg>
  );
}

const profiles = [
  { name: "WhatsApp", href: "https://wa.me/6281575774233", icon: <FaWhatsapp />, className: styles.whatsapp },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/riski-m", icon: <FaLinkedin />, className: styles.linkedin },
  { name: "GitHub", href: "https://github.com/risktbh", icon: <FaGithub />, className: styles.github },
  { name: "Email", href: "mailto:mardiantoriski5@gmail.com", icon: <GmailIcon />, className: styles.gmail },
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
            {profiles.map(({ name, href, icon, className }) => (
              <li key={name}>
                <a
                  className={className}
                  href={href}
                  aria-label={name}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  <span className={styles.icon} aria-hidden="true">{icon}</span>
                </a>
              </li>
            ))}
          </ul>
        </header>

        <LocationDisplay visible={visible} />

        <dl className={styles.details}>
          <div>
            <dt>Work preference</dt>
            <dd><LuLaptop aria-hidden="true" />Remote</dd>
            <dd><LuArrowLeftRight aria-hidden="true" />Hybrid</dd>
            <dd><LuBuilding2 aria-hidden="true" />On-site</dd>
          </div>
          <div>
            <dt>Employment type</dt>
            <dd><LuClock3 aria-hidden="true" />Full-time</dd>
            <dd><LuPenTool aria-hidden="true" />Freelance</dd>
            <dd><LuFilePenLine aria-hidden="true" />Contract</dd>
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
