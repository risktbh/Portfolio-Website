import { FiChevronDown } from "react-icons/fi";
import { SiCisco, SiLangchain, SiReact, SiN8N } from "react-icons/si";
import { TbFingerprint, TbShieldLockFilled } from "react-icons/tb";
import AboutModal from "./AboutModal";
import styles from "./AboutModal.module.css";

const specialties = [
  {
    title: "AI & Agentic Engineering",
    icon: <SiLangchain />,
    topics: [
      ["AI agents", "Autonomous workflows and tool orchestration"],
      ["Language models", "LangChain and embeddings"],
      ["Retrieval", "Retrieval-augmented generation (RAG) with pgvector"],
      ["Text analysis", "Classification and summarization with IBM Granite"],
    ],
  },
  {
    title: "Full-Stack Development",
    icon: <SiReact />,
    topics: [
      ["Frontend", "Next.js, React, Tailwind CSS and Blade"],
      ["Backend", "TypeScript, Python, PHP and Laravel"],
      ["Databases", "PostgreSQL, MySQL and Prisma ORM"],
      ["Integration", "REST API design and data pipelines"],
    ],
  },
  {
    title: "Automation & Infrastructure",
    icon: <SiN8N />,
    topics: [
      ["Automation", "Workflow automation with n8n"],
      ["Delivery", "CI/CD with Git, GitHub and Vercel"],
      ["Systems", "Linux system administration"],
      ["Containers", "Application deployment with Docker"],
    ],
  },
  {
    title: "Cisco Networking",
    icon: <SiCisco />,
    topics: [
      ["Routing & switching", "IP addressing, OSPF routing and switch configuration"],
      ["Enterprise networks", "Wireless connectivity, address translation and network automation"],
    ],
  },
  {
    title: "Cybersecurity",
    icon: <TbShieldLockFilled />,
    description: "I analyze malware behavior and DDoS traffic to understand how attacks affect systems. I also simulate attacks in controlled tests to evaluate how security controls respond.",
    topics: [
      ["Traffic analysis", "Inspecting packets with Wireshark to spot unusual network activity"],
      ["Network mapping", "Identifying devices and services with Nmap during security tests"],
      ["Applied cryptography", "Using digital signatures to verify shipping updates on BelanjaTech"],
      ["Security education", "Certified Cybersecurity Educator Professional (CCEP)"],
    ],
  },
  {
    title: "Digital Forensics",
    icon: <TbFingerprint />,
    description: "I use hardware and software techniques to recover lost data from storage devices. I examine the recovered files to understand what happened and when.",
    topics: [
      ["Digital evidence", "Preserving recovered files and their original metadata"],
      ["Timeline analysis", "Comparing file timestamps with system logs to reconstruct events"],
    ],
  },
];

export default function SpecialtiesDialog({ onClose }) {
  return (
    <AboutModal className={styles.specialties} titleId="specialties-title" onClose={onClose}>
      <div className={styles.skills}>
        <h2 id="specialties-title">Specialties</h2>
        {specialties.map(({ title, icon, description, topics }) => (
          <details key={title}>
            <summary>
              <span className={styles.logo} aria-hidden="true">{icon}</span>
              {title}
              <FiChevronDown className={styles.chevron} aria-hidden="true" />
            </summary>
            {description && <p className={styles.skillDescription}>{description}</p>}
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
