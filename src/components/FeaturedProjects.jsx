import { useRef, useState } from "react";
import { FaJava } from "react-icons/fa";
import {
  LuArrowUpRight, LuBlocks, LuBraces, LuChevronLeft, LuChevronRight, LuDatabase,
  LuGamepad2, LuGitBranch, LuHash, LuKeyRound, LuMaximize2, LuUsers, LuX,
} from "react-icons/lu";
import {
  SiGo, SiLangchain, SiLaravel, SiN8N, SiNextdotjs, SiPhp, SiPostgresql, SiReact, SiTypescript,
} from "react-icons/si";
import styles from "./FeaturedProjects.module.css";

const techIcons = {
  React: <SiReact color="#67dafb" />,
  TypeScript: <SiTypescript color="#72adff" />,
  Phaser: <LuGamepad2 color="#bdadff" />,
  Go: <SiGo color="#58d7f6" size="1.48em" />,
  PostgreSQL: <SiPostgresql color="#93baff" />,
  "Next.js": <SiNextdotjs color="#eee" />,
  Blockchain: <LuBlocks color="#87dfb3" />,
  "ML-DSA": <LuKeyRound color="#bbabff" />,
  "SHA-256": <LuHash color="#7dcffe" />,
  PHP: <SiPhp color="#b9bcff" />,
  Laravel: <SiLaravel color="#ff8580" />,
  "CI/CD": <LuGitBranch color="#7eead5" />,
  "Training Team": <LuUsers color="#ffc870" />,
  LangChain: <SiLangchain color="#b9eedd" />,
  pgvector: <LuDatabase color="#aabbff" />,
  n8n: <SiN8N color="#ff9389" />,
  Java: <FaJava color="#ffc890" />,
  "REST APIs": <LuBraces color="#a4b9ff" />,
};

function formatNumber(value) {
  return String(value).padStart(2, "0");
}

function TechStack({ technologies }) {
  return (
    <ul className={styles.stack} aria-label="Tech stack">
      {technologies.map(tech => (
        <li key={tech}>
          {techIcons[tech] && <span aria-hidden="true">{techIcons[tech]}</span>}
          {tech}
        </li>
      ))}
    </ul>
  );
}

export default function FeaturedProjects({ items }) {
  const [active, setActive] = useState(0);
  const dialog = useRef(null);
  const gesture = useRef(null);
  const thumbnails = useRef(null);
  const item = items[active];
  const { gallery } = item;
  const imageAlt = item.imageAlt ?? `${item.title} preview`;

  function moveBy(delta) {
    setActive(index => (index + delta + items.length) % items.length);
  }

  function openDetails() {
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }

  function startGesture(event) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = { x: event.clientX, y: event.clientY, dragged: false };
  }

  function endGesture(event) {
    const start = gesture.current;
    if (!event.isPrimary || !start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    // Browsers may deliver a click after a swipe on the same button.
    start.dragged = Math.hypot(dx, dy) > 12;
    if (Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy)) {
      moveBy(-Math.sign(dx));
    }
  }

  function navigateGallery(event) {
    if (dialog.current.open || event.altKey || event.ctrlKey || event.metaKey) return;
    const fromThumbnail = thumbnails.current.contains(event.target);
    const index = fromThumbnail ? Number(event.target.dataset.index) : active;
    const next = {
      ArrowLeft: (index + items.length - 1) % items.length,
      ArrowRight: (index + 1) % items.length,
      Home: fromThumbnail ? 0 : undefined,
      End: fromThumbnail ? items.length - 1 : undefined,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    if (fromThumbnail) thumbnails.current.children[next].focus({ preventScroll: true });
  }

  function tapThumbnail(event, index) {
    // A fast swipe can suppress the next synthetic click on touchscreens.
    if (!event.isPrimary || event.pointerType !== "touch") return;
    const releasedOver = document.elementFromPoint(event.clientX, event.clientY);
    if (event.currentTarget.contains(releasedOver)) setActive(index);
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className={styles.section}
      style={{ "--project-accent": gallery.accent }} onKeyDown={navigateGallery}>
      <header className={styles.heading}>
        <h2 id="projects-title" className="font-extrabold text-white tracking-tight">
          Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-300">Projects</span>
        </h2>
        <span className={styles.counter}>
          <b>{formatNumber(active + 1)}</b> / {formatNumber(items.length)}
        </span>
      </header>

      <button
        type="button"
        className={styles.poster}
        aria-label={`View details for ${item.title}`}
        aria-haspopup="dialog"
        onPointerDown={startGesture}
        onPointerUp={endGesture}
        onPointerCancel={() => { gesture.current = null; }}
        onClick={event => {
          if (!event.detail || !gesture.current?.dragged) openDetails();
        }}
      >
        <img key={item.id} src={item.image} alt={imageAlt} draggable="false" />
        <span className={styles.enlarge} aria-hidden="true"><LuMaximize2 /></span>
      </button>

      <div className={styles.info}>
        <div className={styles.category}>
          <span aria-hidden="true">{gallery.icon}</span>
          {gallery.category ?? item.subtitle}
        </div>
        <div className={styles.title}>
          <h3 aria-live="polite" aria-atomic="true">{gallery.title ?? item.title}</h3>
          <button type="button" aria-label="View details" aria-haspopup="dialog" onClick={openDetails}>
            <span>View details</span>
            <LuArrowUpRight aria-hidden="true" />
          </button>
        </div>
        <p className={styles.description}>{gallery.summary}</p>
        <TechStack technologies={item.techStack} />
      </div>

      <div className={styles.controls} role="group" aria-label="Choose a project">
        <button type="button" className={styles.arrow} aria-label="Previous project" onClick={() => moveBy(-1)}>
          <LuChevronLeft aria-hidden="true" />
        </button>
        <div className={styles.thumbnails} ref={thumbnails}>
          {items.map((project, index) => (
            <button key={project.id} type="button" aria-pressed={active === index}
              aria-label={`Show ${project.title}`} onClick={() => setActive(index)}
              onPointerUp={event => tapThumbnail(event, index)}
              data-index={index} style={{ "--thumbnail-accent": project.gallery.accent }}>
              <img src={project.image} alt="" draggable="false" />
              <span className={styles.caption}>
                <small>{formatNumber(index + 1)}</small>
                <strong>{project.gallery.title ?? project.title}</strong>
              </span>
            </button>
          ))}
        </div>
        <button type="button" className={styles.arrow} aria-label="Next project" onClick={() => moveBy(1)}>
          <LuChevronRight aria-hidden="true" />
        </button>
      </div>

      <dialog className={styles.dialog} ref={dialog} role="dialog" aria-labelledby="project-title"
        onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <div>
          <header>
            <h3 id="project-title">{item.title}</h3>
            <button type="button" aria-label="Close project details" onClick={() => dialog.current.close()}>
              <LuX aria-hidden="true" />
            </button>
          </header>
          <img src={item.image} alt={imageAlt} />
          <div className={styles.detailBody}>
            <p className={styles.category}>{item.subtitle}</p>
            <p className={styles.description}>{item.description}</p>
            <TechStack technologies={item.techStack} />
          </div>
        </div>
      </dialog>
    </section>
  );
}
