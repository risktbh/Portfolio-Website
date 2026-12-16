import granite from "../assets/certf/1756545212830.png";
import enterpriseDetails from "../assets/certf/1756546327374.jpg";
import networkSecurity from "../assets/certf/1768225008780.jpg";
import introduction from "../assets/certf/1770645569434.jpg";
import enterprisePreview from "../assets/certf/1770646366676.jpg";
import enterprise from "../assets/certf/1770646366836.png";
import ccep from "../assets/certf/1792120588820.png";
import procurementManager from "../assets/certf/1795838800586.jpg";
import negotiation from "../assets/certf/1795839248449.jpg";
import costReduction from "../assets/certf/1795839403233.jpg";
import aiProcurement from "../assets/certf/1795839554342.jpg";
import trustworthyAI from "../assets/certf/1795839773147.jpg";
import jouleStudioPdf from "../assets/certf/certificate.pdf";
import jouleStudioPreview from "../assets/certf/introducing-joule-studio.png";

export const certifications = [
  {
    id: 12,
    title: "Introducing Joule Studio",
    issuer: "SAP Learning",
    issued: "16 Dec 2026",
    image: jouleStudioPreview,
    pdf: jouleStudioPdf,
    orientation: "portrait",
    verifyUrl: "https://badger.learning.sap.com/verify/xegeb-dekit-talos-legap-gokep",
    category: "AI & Data",
    description: "Covers the role of Joule Studio in SAP Business AI and how to use Joule Work Agents and n8n automations.",
    skills: ["SAP Business AI", "Joule Studio", "n8n"],
  },
  {
    id: 1,
    title: "Certified Cybersecurity Educator Professional (CCEP)",
    issuer: "Red Team Leaders",
    issued: "16 Oct 2026",
    image: ccep,
    verifyUrl: "https://courses.redteamleaders.com/exam-completion/6111ce461240db29",
    category: "Cybersecurity",
    description: "Focuses on teaching cybersecurity concepts and explaining how to protect information systems.",
    skills: ["Cybersecurity", "Security education"],
  },
  {
    id: 2,
    title: "Data Classification and Summarization Using IBM Granite",
    issuer: "IBM SkillsBuild",
    issued: "30 Aug 2025",
    image: granite,
    verifyUrl: "https://www.credly.com/badges/8b58ba8d-07d4-4f31-953f-6580fe18162c",
    category: "AI & Data",
    description: "Applies IBM Granite language models to classify text and summarize the key information in documents.",
    skills: ["Generative AI", "NLP", "IBM Granite"],
  },
  {
    id: 3,
    title: "Network Security",
    issuer: "Cisco Networking Academy",
    issued: "12 Jan 2026",
    image: networkSecurity,
    category: "Cybersecurity",
    description: "Covers network security principles and the techniques used to protect network infrastructure.",
    skills: ["Network security", "Cisco"],
  },
  {
    id: 7,
    title: "Building Trustworthy AI Systems: Transparency, Explainability, and Control with ISO/IEC TR 24028",
    listTitle: "Building Trustworthy AI Systems (ISO/IEC TR 24028)",
    issuer: "LinkedIn Learning",
    issued: "27 Nov 2026",
    image: trustworthyAI,
    category: "AI & Data",
    description: "Explores how to explain AI decisions, assess risks and maintain human oversight of AI systems.",
    skills: ["Responsible AI", "AI governance", "Risk management"],
  },
  {
    id: 8,
    title: "AI Procurement: How to Evaluate and Adopt AI Vendors and Solutions",
    issuer: "LinkedIn Learning",
    issued: "27 Nov 2026",
    image: aiProcurement,
    category: "Business",
    description: "Covers how to compare AI vendors, evaluate their solutions and plan adoption around business needs.",
    skills: ["AI for business", "Procurement", "Vendor evaluation"],
  },
  {
    id: 9,
    title: "Strategic Negotiation",
    issuer: "LinkedIn Learning",
    issued: "27 Nov 2026",
    image: negotiation,
    category: "Business",
    description: "Focuses on preparing for negotiations, identifying shared interests and reaching agreements.",
    skills: ["Strategic negotiation"],
  },
  {
    id: 10,
    title: "Cost Reduction for Procurement: Using Demand-side Tools",
    issuer: "LinkedIn Learning",
    issued: "26 Nov 2026",
    image: costReduction,
    category: "Business",
    description: "Explores how teams can reduce procurement costs by reviewing what they buy and how much they need.",
    skills: ["Cost reduction", "Business strategy", "Demand management"],
  },
  {
    id: 11,
    title: "Getting Started as a Project Procurement Manager",
    issuer: "LinkedIn Learning",
    issued: "25 Nov 2026",
    image: procurementManager,
    category: "Business",
    description: "Introduces the procurement manager’s role in planning purchases and coordinating suppliers for a project.",
    skills: ["Project procurement management"],
  },
  {
    id: 4,
    title: "CCNAv7: Enterprise Networking, Security, and Automation",
    issuer: "Cisco Networking Academy",
    issued: "10 Oct 2024",
    thumbnail: enterprisePreview,
    image: enterprise,
    courseDetails: enterpriseDetails,
    verifyUrl: "https://www.credly.com/badges/ffc94cc1-6d17-4f19-9eba-08b65c6b355c",
    category: "Networking",
    description: "Covers OSPF routing, access controls, address translation and automation in enterprise networks.",
    skills: ["OSPF", "Access control", "Automation"],
  },
  {
    id: 6,
    title: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    issued: "14 Feb 2024",
    image: introduction,
    category: "Networking",
    description: "Explores network architecture, communication models and how IP addressing connects devices.",
    skills: ["Network fundamentals", "IP connectivity"],
  },
  {
    id: 5,
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco",
    category: "Networking",
    description: "Covers switch configuration, router operation and wireless connectivity in enterprise networks.",
    skills: ["Switching", "Routing", "Wireless"],
  },
];
