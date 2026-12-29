import { FiChevronDown } from "react-icons/fi";
import { SiLangchain, SiReact, SiN8N } from "react-icons/si";
import AboutModal from "./AboutModal";
import styles from "./AboutModal.module.css";

const specialties = [
  {
    title: "AI & agentic engineering",
    icon: <SiLangchain />,
    topics: [
      ["AI agents", "Autonomous workflows and tool orchestration"],
      ["Language models", "LangChain and embeddings"],
      ["Retrieval", "Retrieval-augmented generation (RAG) with pgvector"],
      ["Text analysis", "Classification and summarization with IBM Granite"],
    ],
  },
  {
    title: "Full-stack development",
    icon: <SiReact />,
    topics: [
      ["Frontend", "Next.js, React, Tailwind CSS and Blade"],
      ["Backend", "TypeScript, Python, PHP and Laravel"],
      ["Databases", "PostgreSQL, MySQL and Prisma ORM"],
      ["Integration", "REST API design and data pipelines"],
    ],
  },
  {
    title: "Automation & infrastructure",
    icon: <SiN8N />,
    topics: [
      ["Automation", "Workflow automation with n8n"],
      ["Delivery", "CI/CD with Git, GitHub and Vercel"],
      ["Infrastructure", "Linux administration and Docker containers"],
      ["Networking & security", "Cisco enterprise networking, CCNA and CCEP"],
    ],
  },
];

export default function SpecialtiesDialog({ onClose }) {
  return (
    <AboutModal className={styles.specialties} titleId="specialties-title" onClose={onClose}>
      <div className={styles.skills}>
        <h2 id="specialties-title">Specialties</h2>
        {specialties.map(({ title, icon, topics }, index) => (
          <details key={title} open={index === 0}>
            <summary>
              <span className={styles.logo} aria-hidden="true">{icon}</span>
              {title}
              <FiChevronDown className={styles.chevron} aria-hidden="true" />
            </summary>
            <dl>
              {topics.map(([topic, detail]) => (
                <div key={topic}>
                  <dt>{topic}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
      </div>
    </AboutModal>
  );
}
