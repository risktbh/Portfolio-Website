import { useLayoutEffect, useRef } from "react";
import {
  FiArrowUpRight, FiAward, FiBookOpen, FiBriefcase, FiCheck,
  FiCode, FiCpu, FiGitBranch, FiLayers, FiShield, FiX,
} from "react-icons/fi";
import wisudaImage from "../assets/wisuda.jpg";
import styles from "./AboutModal.module.css";

const sections = [
  { id: "experience", label: "Experience", icon: <FiBriefcase />, content: <Experience /> },
  { id: "specialties", label: "Specialties", icon: <FiLayers />, content: <Specialties /> },
  { id: "education", label: "Education", icon: <FiBookOpen />, content: <Education /> },
];

export default function AboutModal({ type, onSelect, onClose }) {
  const dialog = useRef(null);
  const tabList = useRef(null);

  useLayoutEffect(() => {
    const node = dialog.current;
    node.showModal();
    tabList.current.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
    return () => node.close();
  }, []);

  function navigateTabs(event) {
    const index = sections.findIndex(section => section.id === type);
    const last = sections.length - 1;
    const next = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onSelect(sections[next].id);
    tabList.current.children[next].focus({ preventScroll: true });
  }

  return (
    <dialog
      ref={dialog}
      role="dialog"
      className={styles.dialog}
      data-section={type}
      aria-labelledby="about-dialog-title"
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className={styles.window}>
        <header className={styles.header}>
          <Orbit />
          <div className={styles.heading}>
            <h2 id="about-dialog-title">About <span>Me</span></h2>
            <button type="button" onClick={onClose} aria-label="Close About Me" className={styles.close}>
              <FiX aria-hidden="true" />
            </button>
          </div>
          <div ref={tabList} className={styles.tabs} role="tablist" aria-label="About Me" onKeyDown={navigateTabs}>
            {sections.map(({ id, label, icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`about-tab-${id}`}
                aria-selected={type === id}
                aria-controls={`about-panel-${id}`}
                tabIndex={type === id ? 0 : -1}
                onClick={() => onSelect(id)}
              >
                <span aria-hidden="true">{icon}</span>{label}
              </button>
            ))}
          </div>
        </header>
        {sections.map(({ id, content }) => (
          <div key={id} className={styles.panel} hidden={type !== id}
            role="tabpanel" id={`about-panel-${id}`} aria-labelledby={`about-tab-${id}`} tabIndex={0}>
            {type === id && content}
          </div>
        ))}
      </div>
    </dialog>
  );
}

function Orbit() {
  return (
    <svg className={styles.orbit} viewBox="0 0 510 145" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="about-planet" cx="24%" cy="20%" r="80%">
          <stop stopColor="#e0f2fe" />
          <stop offset=".32" stopColor="currentColor" />
          <stop offset="1" stopColor="#29266d" />
        </radialGradient>
      </defs>
      <g stroke="currentColor" transform="rotate(-14 312 58)">
        <ellipse cx="312" cy="58" rx="102" ry="18" opacity=".5" />
        <ellipse cx="312" cy="58" rx="170" ry="32" opacity=".35" />
        <ellipse cx="312" cy="58" rx="246" ry="52" strokeDasharray="2 5" opacity=".5" />
        <circle cx="173" cy="40" r="3" fill="#e0f2fe" />
        <circle cx="395" cy="86" r="4" fill="currentColor" />
      </g>
      <circle cx="312" cy="58" r="33" fill="url(#about-planet)" />
      <path d="M213 82c9 16 208-32 198-50" stroke="currentColor" strokeWidth="1.5" />
      <path d="m234 14 1.6 6.4L242 22l-6.4 1.6L234 30l-1.6-6.4L226 22l6.4-1.6ZM384 70l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="#dbeafe" />
    </svg>
  );
}

const experience = [
  {
    role: "Learning Management System Intern",
    company: "PT. Krakatau Posco",
    period: "2026 – Present",
    type: "Internship",
    work: [
      "Set up and maintained the company’s LMS and its online training modules.",
      "Monitored performance, resolved technical issues and improved the onboarding interface.",
      "Built dashboards to track training completion, engagement and program effectiveness.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "PT Muti Jaya Sejahtera",
    period: "2025",
    type: "Contract",
    work: [
      "Built and maintained web and mobile apps for HR and employee finances.",
      "Designed data structures and workflows to keep records consistent and easy to retrieve.",
      "Worked independently on a remote contract, using Git to manage and deliver changes.",
    ],
  },
];

function Experience() {
  return (
    <ol className={styles.timeline} aria-label="Professional experience">
      {experience.map(job => (
        <li key={job.company}>
          <div className={styles.period}>
            <strong>{job.period}</strong>
            <span>{job.type}</span>
          </div>
          <article>
            <h3>{job.role}</h3>
            <p className={styles.company}>{job.company}</p>
            <ul className={styles.work}>
              {job.work.map(item => <li key={item}><FiCheck aria-hidden="true" />{item}</li>)}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  );
}

const specialties = [
  {
    title: "AI & Agentic Engineering",
    icon: <FiCpu />,
    color: styles.violet,
    topics: [
      ["AI agents", "Autonomous workflows and tool orchestration"],
      ["Language models", "LangChain and embeddings"],
      ["Retrieval", "Retrieval-augmented generation (RAG) with pgvector"],
      ["Text analysis", "Classification and summarization with IBM Granite"],
    ],
  },
  {
    title: "Modern Full-Stack Architecture",
    icon: <FiCode />,
    color: styles.blue,
    topics: [
      ["Frontend", "Next.js, React, Tailwind CSS and Blade"],
      ["Backend", "TypeScript, Python, PHP and Laravel"],
      ["Databases", "PostgreSQL, MySQL and Prisma ORM"],
      ["Integration", "REST API design and data pipelines"],
    ],
  },
  {
    title: "Automation & Infrastructure",
    icon: <FiGitBranch />,
    color: styles.mint,
    topics: [
      ["Automation", "Workflow automation with n8n"],
      ["Delivery", "CI/CD with Git, GitHub and Vercel"],
      ["Infrastructure", "Linux administration and Docker containers"],
      ["Networking & security", "Cisco enterprise networking, CCNA and CCEP"],
    ],
  },
];

function Specialties() {
  return (
    <div className={styles.specialties}>
      {specialties.map(({ title, icon, topics, color }) => (
        <section className={color} key={title}>
          <h3><span aria-hidden="true">{icon}</span>{title}</h3>
          <dl>
            {topics.map(([topic, detail]) => (
              <div key={topic}>
                <dt>{topic}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

function Education() {
  return (
    <div className={styles.education}>
      <figure>
        <img src={wisudaImage} alt="Riski Mardianto receiving his degree at graduation" width={6000} height={4000} decoding="async" />
        <figcaption>Class of 2026</figcaption>
      </figure>
      <div className={styles.degree}>
        <div className={styles.gpa}><FiAward aria-hidden="true" />GPA 3.74 / 4.00</div>
        <h3>Bachelor’s Degree in Computer Engineering</h3>
        <p>University of Amikom Yogyakarta</p>
        <a
          className={styles.thesis}
          href="https://eprints.amikom.ac.id/id/eprint/31847/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View undergraduate thesis on Amikom ePrints in a new tab"
        >
          <span>Undergraduate thesis <FiArrowUpRight aria-hidden="true" /></span>
          <strong>Implementation of Blockchain as a Shipping Status Audit Trail on the BelanjaTech E-Commerce Website</strong>
          <p>I built a store with Next.js and PostgreSQL, using a blockchain audit trail and post-quantum ML-DSA signatures to verify shipping updates and detect tampering.</p>
        </a>
      </div>
      <section className={styles.mint}>
        <h4><FiShield aria-hidden="true" />Security & Cryptography</h4>
        <p>Cyber Security · Network Security · Digital Forensics · Malware Analysis · Advanced Cryptography</p>
      </section>
      <section className={styles.blue}>
        <h4><FiLayers aria-hidden="true" />Systems & Development</h4>
        <p>Algorithms · Cloud Computing · System Administration · Web Programming · Database Management</p>
      </section>
    </div>
  );
}
