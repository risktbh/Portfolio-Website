import { lazy, Suspense, useState, useEffect, useLayoutEffect, useRef } from "react";
import profileImage from "./assets/profile.jpg";
import { LuBrainCircuit, LuGamepad2, LuGraduationCap, LuShoppingBag, LuSmartphone } from "react-icons/lu";
import {
  SiGmail, SiNextdotjs, SiTypescript, SiGo, SiPython, SiFlutter,
  SiLangchain, SiPostgresql, SiN8N, SiReact, SiTailwindcss, SiPrisma,
  SiSupabase, SiLaravel, SiPostman, SiDocker, SiGithub, SiVercel,
  SiSap, SiGoogleappsscript, SiGooglesheets,
} from "react-icons/si";
import {
  FaJava, FaLinkedin, FaGithub, FaWhatsapp,
  FaClipboardCheck, FaPiggyBank,
  FaLayerGroup,
  FaCogs,
  FaShieldAlt,
} from "react-icons/fa";
import Button from "./components/Button";
import ResumeButton from "./components/ResumeButton";
import Contact from "./components/Contact";
import MusicPlayer from "./components/MusicPlayer";
import Pattern from "./components/Pattern";
import SwarmCursor from "./components/SwarmCursor";
import Loader from "./components/Loader";
import InfiniteMarquee from "./components/InfiniteMarquee";
import TypewriterText from "./components/TypewriterText";
import usePortfolioAssets from "./hooks/usePortfolioAssets";
import { portfolioModules } from "./portfolioModules";
import useSectionScroll from "./hooks/useSectionScroll";
import Certifications from "./components/Certifications";
import NavTabs from "./components/NavTabs";
import AboutCard from "./components/AboutCard";
import about from "./components/About.module.css";
import experienceArt from "./assets/about/experience.webp";
import specialtiesArt from "./assets/about/specialties.webp";
import educationArt from "./assets/about/education.webp";
import FeaturedProjects from "./components/FeaturedProjects";
import dokarImg from "./assets/Dokar/1.jpg";
import elevateHrImg from "./assets/elevatehr-cover.webp";
import belanjaTechImg from "./assets/belanjatech.png";
import poPendingImg from "./assets/popending.webp";
import kpOwlImg from "./assets/kpowl-cover.webp";

const aboutDialogs = {
  experience: lazy(portfolioModules.experience),
  specialties: lazy(portfolioModules.specialties),
  education: lazy(portfolioModules.education),
};

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const techStack = [
  { name: "Next.js", icon: SiNextdotjs, color: "white" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Golang", icon: SiGo, color: "#00ADD8" },
  { name: "Java", icon: FaJava, color: "#f89820" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "Flutter", icon: SiFlutter, color: "#02569B" },
  { name: "LangChain", icon: SiLangchain, color: "white" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "SAP ERP", icon: SiSap, color: "#38BDF8" },
  { name: "Vendor Evaluation", icon: FaClipboardCheck, color: "#C4B5FD" },
  { name: "Cost Reduction", icon: FaPiggyBank, color: "#FBBF24" },
  { name: "Risk & Compliance", icon: FaShieldAlt, color: "#34D399" },
  { name: "AppSheet", icon: FaLayerGroup, color: "#60A5FA" },
  { name: "Apps Script", icon: SiGoogleappsscript, color: "#FB923C" },
  { name: "Excel / Google Sheets", icon: SiGooglesheets, color: "#22C55E" },
  { name: "n8n Automation", icon: SiN8N, color: "#FF6D5A" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Prisma ORM", icon: SiPrisma, color: "white" },
  { name: "RAG & pgvector", icon: SiSupabase, color: "#3ECF8E" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  { name: "REST APIs", icon: SiPostman, color: "#FF6C37" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Git & GitHub", icon: SiGithub, color: "white" },
  { name: "Vercel", icon: SiVercel, color: "white" }
];

const projectsData = [
  {
    id: 5,
    title: "PO Pending",
    subtitle: "Procurement Simulator",
    gallery: {
      icon: <LuGamepad2 />,
      accent: "#6de5cf",
      summary: "Run a purchasing desk in a pixel art office. Compare quotes and choose a supplier.",
    },
    techStack: ["React", "TypeScript", "Phaser", "Go", "PostgreSQL"],
    description:
      "Manage purchase requests, compare supplier quotes, and build a career in a pixel art office.",
    image: poPendingImg,
    imageAlt: "PO Pending procurement simulator. Two colleagues compare supplier quotes in a pixel art office.",
  },
  {
    id: 1,
    title: "BelanjaTech",
    subtitle: "E-Commerce Platform with Blockchain Security",
    gallery: {
      icon: <LuShoppingBag />,
      accent: "#86dfbf",
      category: "Secure E-Commerce",
      summary: "Verify shipping updates with digital signatures and a blockchain audit trail.",
    },
    techStack: [
      "Next.js",
      "Blockchain",
      "ML-DSA",
      "SHA-256"
    ],
    description:
      "Built a full-stack e-commerce platform and engineered its security layer to protect transaction and logistics data using ML-DSA post-quantum signatures and SHA-256 hash chains.",
    image: belanjaTechImg,
  },
  {
    id: 2,
    title: "KP-OWL PT Krakatau Posco",
    subtitle: "Learning Management System",
    gallery: {
      icon: <LuGraduationCap />,
      accent: "#ffd188",
      title: "KP-OWL",
      category: "PT Krakatau Posco",
      summary: "Manage employee training, course updates and events on a shared learning platform.",
    },
    techStack: ["PHP", "Laravel", "CI/CD", "Training Team"],
    description:
      "Administered PT Krakatau Posco's OWL LMS, overseeing platform configurations and communication channels to support corporate training sessions and events.",
    image: kpOwlImg,
    imageAlt: "OWL Learning Hub for PT Krakatau Posco. A tablet shows a training video and course progress beside a yellow hard hat.",
  },
  {
    id: 3,
    title: "ElevateHR",
    subtitle: "Agentic HR People Assistant",
    gallery: {
      icon: <LuBrainCircuit />,
      accent: "#bcb5ff",
      category: "AI for HR",
      summary: "Ask about employee records and automate everyday HR tasks with an AI assistant.",
    },
    techStack: ["Next.js", "LangChain", "pgvector", "n8n"],
    description:
      "Engineered an AI-powered agentic People Assistant to autonomously process natural language inquiries regarding employee data and automate core HR workflows.",
    image: elevateHrImg,
    imageAlt: "ElevateHR, your AI HR assistant. An employee asks how much leave she has left. The assistant replies that she has 8 days remaining.",
  },
  {
    id: 4,
    title: "Dokar Platform",
    subtitle: "HR & Employee Finance",
    gallery: {
      icon: <LuSmartphone />,
      accent: "#87d8ff",
      summary: "Manage personnel records and payroll from a single web and mobile platform.",
    },
    techStack: ["React", "Next.js", "TypeScript", "Java", "REST APIs"],
    description:
      "Architected a comprehensive full-stack web and native mobile application for processing sensitive personnel records and payroll data.",
    image: dokarImg,
  },
];

function TechStack() {
  return (
    <div className="py-1">
      <InfiniteMarquee
        items={techStack.map((tech) => (
          <div
            key={tech.name}
            className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-indigo-500/50 hover:bg-slate-900/80 transition duration-200"
          >
            <tech.icon size={20} color={tech.color} aria-hidden="true" />
            <span className="font-semibold text-slate-200 text-sm sm:text-base whitespace-nowrap">
              {tech.name}
            </span>
          </div>
        ))}
        duration={36}
        gap={14}
      />
    </div>
  );
}

export default function App() {
  const { progress, failure, audioRef } = usePortfolioAssets();
  const [ready, setReady] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const [aboutModalType, setAboutModalType] = useState(null);
  const ActiveDialog = aboutDialogs[aboutModalType];

  useSectionScroll(navItems, ready && !mobileOpen && !aboutModalType);

  // The loader locks scrolling while the browser handles the initial URL fragment.
  useLayoutEffect(() => {
    if (ready && navItems.some(item => item.href === window.location.hash)) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    }
  }, [ready]);

  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setMobileOpen(false);
    const dismissOutside = (event) => {
      if (!event.target.closest(".site-header")) close();
    };
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;
      close();
      menuButtonRef.current?.focus();
    };

    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  return (
    <>
      {!ready && <Loader progress={progress} failure={failure} onComplete={() => setReady(true)} />}

      <div inert={!ready} className="relative min-h-screen text-slate-100 selection:bg-indigo-500 selection:text-white">
        {/* Background Starry Night */}
        <Pattern />

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="site-header sticky top-0 z-30 bg-slate-950 md:bg-slate-950/95 border-b border-slate-800/80">
          <div className="site-frame relative flex items-center gap-x-2 py-3.5 md:grid md:grid-cols-[1fr_auto_1fr] lg:gap-x-4">
            <a
              href="#home"
              className="relative mr-auto inline-flex rounded-md pr-[0.82em] text-[23px] font-bold leading-[1.1] tracking-[-0.05em] text-[#f5f7ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 md:text-[19px] lg:text-[26px]"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                window.scrollTo({ top: 0 });
              }}
              aria-label="Portfolio Home"
            >
              <span className="pb-0.5 italic">Portfolio</span>
              <svg aria-hidden="true" viewBox="0 0 100 39" className="pointer-events-none absolute right-0 top-[-0.22em] w-[3.95em]">
                <defs>
                  <linearGradient id="portfolio-trail">
                    <stop stopColor="#818cf8" stopOpacity="0" />
                    <stop offset="1" stopColor="#77dfff" />
                  </linearGradient>
                </defs>
                <path d="M3 36Q53 36 82 21Q87 19 89 17Q85 23 78 26Q55 37 3 36" fill="url(#portfolio-trail)" />
                <path d="M91 1Q92 8 99 9Q92 10 91 17Q90 10 83 9Q90 8 91 1" fill="#8ae2ff" />
              </svg>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              className="md:hidden p-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800/60 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              aria-controls="portfolio-menu"
              aria-expanded={mobileOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>

            <div
              id="portfolio-menu"
              className={`${mobileOpen ? "flex" : "hidden"} site-frame absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] flex-col gap-4 overflow-y-auto border-t border-slate-800 bg-slate-950/95 py-4 md:contents`}
            >
              <NavTabs items={navItems} onNavigate={() => setMobileOpen(false)} />
              <div className="flex justify-center border-t border-slate-800/80 pt-4 md:col-start-3 md:row-start-1 md:mr-12 md:justify-self-end md:border-0 md:pt-0">
                <ResumeButton onClick={() => setMobileOpen(false)} />
              </div>
            </div>
            <div className="size-9 shrink-0 md:col-start-3 md:row-start-1 md:justify-self-end">
              <MusicPlayer ready={ready} audioRef={audioRef} />
            </div>
          </div>
        </header>

        {/* Main */}
        <main className="site-frame flex-1 flex flex-col">
          {/* Hero */}
          <section
            id="home"
            className="flex flex-col-reverse items-center justify-center gap-9 pt-8 pb-11 md:flex-row md:gap-[min(6vw,7rem)] md:pb-8"
          >
            <div className="w-full min-w-0 text-center md:w-auto md:text-left">
              <h1 className="text-[min(10.15vw,2.375rem)] font-extrabold leading-[1.15] tracking-[-.04em] text-white md:text-[4.4vw] md:leading-none md:tracking-tight xl:text-[min(4.75vw,5.5rem)]">
                <span className="max-md:block max-md:mb-1 max-md:text-[17px] max-md:font-medium max-md:leading-tight max-md:tracking-normal max-md:text-[#d0d9ec]">
                  Hi, I'm
                </span>{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-300">Riski Mardianto</span>
                <span className="hidden md:inline">,<br />a </span>
                <span className="max-md:block max-md:mt-1.5 max-md:text-[22px] max-md:font-semibold max-md:leading-tight max-md:tracking-[-.02em] max-md:text-[#f2f6ff]">
                  Software Developer
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-[300px] text-balance text-base leading-[1.52] text-[#b9c6d9] md:mx-0 md:mt-6 md:max-w-2xl md:text-wrap md:text-xl md:font-light md:text-slate-300 md:max-xl:max-w-[50vw] lg:text-2xl">
                I turn ideas into practical software, building web applications that solve real-world problems and simplify everyday tasks.
              </p>

              <div className="mt-[30px] flex justify-center md:mt-8 md:justify-start">
                <Button text="About Me" href="#about" />
              </div>

              <div className="mt-5 flex items-center justify-center gap-1.5 text-slate-400 max-md:[&>a]:grid max-md:[&>a]:size-11 max-md:[&>a]:place-items-center md:mt-10 md:justify-start md:gap-7">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/riski-m"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="hover:text-indigo-400 transition-colors duration-200"
                >
                  <FaLinkedin className="size-6 md:size-7" aria-hidden="true" />
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/risktbh"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="hover:text-white transition-colors duration-200"
                >
                  <FaGithub className="size-6 md:size-7" aria-hidden="true" />
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/+6281575774233"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp chat"
                  className="hover:text-emerald-400 transition-colors duration-200"
                >
                  <FaWhatsapp className="size-6 md:size-7" aria-hidden="true" />
                </a>

                {/* Gmail */}
                <a
                  href="mailto:mardiantoriski5@gmail.com"
                  aria-label="Send Email"
                  className="hover:text-rose-400 transition-colors duration-200"
                >
                  <SiGmail className="size-6 md:size-7" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative shrink-0">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-indigo-500 via-sky-500 to-indigo-400 opacity-40 blur-xl pointer-events-none" />
              <img
                src={profileImage}
                fetchPriority="high"
                alt="Profile photo of Riski Mardianto"
                className="relative w-56 sm:w-72 md:w-[clamp(15rem,min(32vw,54dvh),34rem)] aspect-square object-cover rounded-full border-4 border-slate-700/80 shadow-[0_0_50px_rgba(99,102,241,0.25)]"
              />
            </div>
          </section>

          {/* About */}
          <section id="about" className={about.section}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-300">Me</span>
            </h2>
            <p className="text-balance sm:text-pretty text-base/relaxed sm:text-lg/relaxed lg:text-xl/relaxed 2xl:text-2xl/relaxed font-light text-slate-300">
              I love figuring out how things work and finding ways to make them better. With a background in{" "}
              <span className="whitespace-nowrap font-semibold text-indigo-300">Computer Engineering</span>, I enjoy{" "}
              <span className="whitespace-nowrap font-semibold text-sky-300">building applications</span>,{" "}
              <span className="whitespace-nowrap font-semibold text-teal-300">solving problems</span>, and continuously learning new technologies along the way.
            </p>

            <div className={about.grid}>
              <AboutCard
                title="Experience"
                illustration={experienceArt}
                accent="#a5b4fc"
                action="View timeline"
                summary="2+ years in web development"
                onClick={() => setAboutModalType("experience")}
              >
                <strong>2+ years</strong> of professional experience building intelligent and scalable web systems.
              </AboutCard>

              <AboutCard
                title="Specialties"
                illustration={specialtiesArt}
                accent="#7dd3fc"
                action="Explore skills"
                summary="6 areas of expertise"
                onClick={() => setAboutModalType("specialties")}
              >
                AI Engineering, Full-Stack Development, Agentic Workflows, Cisco Networking, Cybersecurity and Digital Forensics
              </AboutCard>

              <AboutCard
                title="Education"
                illustration={educationArt}
                accent="#5eead4"
                action="View degree"
                summary="Computer Engineering"
                onClick={() => setAboutModalType("education")}
              >
                Bachelor’s Degree in Computer Engineering
                <strong className="block">Concentration in Cybersecurity</strong>
              </AboutCard>
            </div>

            {/* Tech Stack */}
            <div className={about.tech}>
              <div className="mb-1 md:mb-3">
                <TypewriterText
                  phrases={[
                    "Innovation.",
                    "Creativity.",
                    "Curiosity.",
                    "Technology.",
                    "Precision.",
                    "Purpose."
                  ]}
                  prefix={"Built with "}
                  typingSpeed={85}
                  deletingSpeed={35}
                  pause={1600}
                  loop={true}
                  cursorColor={"#cdb5eb"}
                  style={{
                    fontSize: "clamp(15px, 5.25vw, 24px)",
                    letterSpacing: "-.03em",
                    fontWeight: 600
                  }}
                />
              </div>

              <TechStack />
            </div>
          </section>

          <FeaturedProjects items={projectsData} />

          <Certifications />

          {/* Contact */}
          <Contact />
        </main>

        {ready && <SwarmCursor />}

        {ActiveDialog && (
          <Suspense fallback={null}>
            <ActiveDialog onClose={() => setAboutModalType(null)} />
          </Suspense>
        )}
      </div>
    </div>
  </>
  );
}
