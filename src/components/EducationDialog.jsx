import { FiArrowUpRight, FiAward, FiShield } from "react-icons/fi";
import wisudaImage from "../assets/wisuda.jpg";
import AboutModal from "./AboutModal";
import styles from "./AboutModal.module.css";

export default function EducationDialog({ onClose }) {
  return (
    <AboutModal className={styles.education} titleId="education-title" onClose={onClose}>
      <div className={styles.graduation}>
        <figure>
          <img src={wisudaImage} alt="Riski Mardianto receiving his degree at graduation"
            width={6000} height={4000} decoding="async" />
          <figcaption>Class of 2026</figcaption>
        </figure>
        <div className={styles.degree}>
          <h2 id="education-title">Education</h2>
          <h3>Bachelor’s Degree in Computer Engineering</h3>
          <p>University of Amikom Yogyakarta</p>
          <p className={styles.concentration}><FiShield aria-hidden="true" />Concentration in Cybersecurity</p>
          <p className={styles.gpa}><FiAward aria-hidden="true" />GPA 3.74 / 4.00</p>
          <section className={styles.thesis}>
            <h4>Undergraduate thesis</h4>
            <a href="https://eprints.amikom.ac.id/id/eprint/31847/" target="_blank" rel="noopener noreferrer">
              Implementation of Blockchain as a Shipping Status Audit Trail on the BelanjaTech E-Commerce Website
              <FiArrowUpRight aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p>I built a store with Next.js and PostgreSQL. A blockchain audit trail and ML-DSA signatures let users verify shipping updates and detect tampering.</p>
          </section>
          <details className={styles.courses}>
            <summary>Selected coursework</summary>
            <h4>Security &amp; Cryptography</h4>
            <p>Cyber Security · Network Security · Digital Forensics · Malware Analysis · Advanced Cryptography</p>
            <h4>Systems &amp; Development</h4>
            <p>Algorithms · Cloud Computing · System Administration · Web Programming · Database Management</p>
          </details>
        </div>
      </div>
    </AboutModal>
  );
}
