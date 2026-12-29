import AboutModal from "./AboutModal";
import styles from "./AboutModal.module.css";

const jobs = [
  {
    role: "Learning Management System Intern",
    company: "PT. Krakatau Posco",
    period: "2026 – Present",
    work: [
      "Set up the company’s learning management system and maintain its online training modules.",
      "Monitor performance, fix technical issues and improve the onboarding experience.",
      "Build dashboards that show training completion, engagement and program effectiveness.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "PT Muti Jaya Sejahtera",
    period: "2025",
    work: [
      "Built and maintained web and mobile apps for HR and employee finances.",
      "Designed data structures and workflows to keep records consistent and easy to retrieve.",
      "Worked independently on a remote contract, using Git to manage and deliver changes.",
    ],
  },
];

export default function ExperienceDialog({ onClose }) {
  return (
    <AboutModal className={styles.experience} titleId="experience-title" onClose={onClose}>
      <div className={styles.career}>
        <h2 id="experience-title">Experience</h2>
        <ol className={styles.timeline}>
          {jobs.map(({ company, role, period, work }) => (
            <li key={company}>
              <p className={styles.period}>{period}</p>
              <h3>{company}</h3>
              <p className={styles.role}>{role}</p>
              <ul>
                {work.map(item => <li key={item}>{item}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </AboutModal>
  );
}
