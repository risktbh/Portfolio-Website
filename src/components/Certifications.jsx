import { useLayoutEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCalendar, FiChevronLeft, FiChevronRight, FiExternalLink, FiMaximize2, FiX } from "react-icons/fi";
import { certifications } from "../data/certifications";
import CredentialArt, { CredentialMark } from "./CredentialArt";
import styles from "./Certifications.module.css";

const PAGE_SIZE = 6;
const groups = new Map([["All", certifications]]);
for (const entry of certifications) {
  if (!groups.has(entry.category)) groups.set(entry.category, []);
  groups.get(entry.category).push(entry);
}

function CertificateImage({ entry, preview = false }) {
  const [imageFailed, setImageFailed] = useState(false);
  const src = preview ? entry.thumbnail || entry.image : entry.image || entry.thumbnail;
  return src && !imageFailed ? (
    <img
      src={src}
      alt={`Certificate for ${entry.title}`}
      className={styles.scan}
      onError={() => setImageFailed(true)}
    />
  ) : <CredentialArt entry={entry} />;
}

function Skills({ entry }) {
  return (
    <ul className={styles.skills} aria-label="Skills">
      {entry.skills.map(skill => <li key={skill}>{skill}</li>)}
    </ul>
  );
}

function VerifyLink({ entry }) {
  if (!entry.verifyUrl?.startsWith("https://")) return null;
  return (
    <a className={styles.verify} href={entry.verifyUrl} target="_blank" rel="noopener noreferrer"
      aria-label={`Verify credential for ${entry.title}`}>
      Verify <FiExternalLink aria-hidden="true" />
    </a>
  );
}

function Detail({ entry }) {
  return (
    <article className={styles.detail} data-category={entry.category}>
      <div className={styles.document}><CertificateImage entry={entry} /></div>
      <div className={styles.copy}>
        <div className={styles.byline}>
          <p className={styles.category}>
            {[entry.issuer, entry.category].filter(Boolean).join(" · ")}
          </p>
          {entry.issued && <span className={styles.date}>
            <FiCalendar aria-hidden="true" /><span className="sr-only">Issued </span>{entry.issued}
          </span>}
        </div>
        <h3 id="credential-dialog-title">{entry.title}</h3>
        {(entry.expires || entry.credentialId) && (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-300">
            {entry.expires && <span>Expires {entry.expires}</span>}
            {entry.credentialId && <span>Credential ID {entry.credentialId}</span>}
          </div>
        )}
        <p className={styles.description}>{entry.description}</p>
        <div className={styles.bottom}>
          <Skills entry={entry} />
          <VerifyLink entry={entry} />
        </div>
      </div>
    </article>
  );
}

export default function Certifications() {
  const [category, setCategory] = useState("All");
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef(null);
  const selectedRow = useRef(null);
  const focusSelection = useRef(false);
  const results = groups.get(category);
  const page = Math.floor(index / PAGE_SIZE);
  const pages = Math.ceil(results.length / PAGE_SIZE);
  const start = page * PAGE_SIZE;
  const rows = results.slice(start, start + PAGE_SIZE);
  const selected = results[index];
  const original = selected.pdf || selected.image || selected.thumbnail;
  const range = rows.length === 1 ? start + 1 : `${start + 1}–${start + rows.length}`;

  useLayoutEffect(() => {
    if (!expanded) return;
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }, [expanded]);

  // Only keyboard navigation should move focus when a new page mounts.
  useLayoutEffect(() => {
    if (!focusSelection.current) return;
    selectedRow.current?.focus();
    focusSelection.current = false;
  }, [index]);

  function selectRow(position) {
    setIndex(position);
    if (window.matchMedia("(max-width: 767px), (max-height: 560px)").matches) setExpanded(true);
  }

  function navigateRows(event, position) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const previous = (position + results.length - 1) % results.length;
    const next = (position + 1) % results.length;
    const target = {
      ArrowDown: next, ArrowRight: next, ArrowUp: previous, ArrowLeft: previous,
      Home: 0, End: results.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    if (target === index) {
      selectedRow.current?.focus();
      return;
    }
    focusSelection.current = true;
    setIndex(target);
  }

  return (
    <section id="certifications" aria-labelledby="certifications-title" className={styles.section}
      style={{ "--page-size": PAGE_SIZE }}>
      <header className={styles.header}>
        <h2 id="certifications-title">Certifications</h2>
        <div className={styles.filters} role="group" aria-label="Filter certifications">
          {Array.from(groups, ([name, entries]) => (
            <button type="button" key={name} aria-pressed={name === category}
              onClick={() => { setCategory(name); setIndex(0); }}>
              {name} <span>{entries.length}</span>
            </button>
          ))}
        </div>
      </header>

      <div className={styles.layout}>
        <div className={styles.browser}>
          <ul className={styles.list} aria-label="Certifications">
            {rows.map((entry, row) => (
              <li key={entry.id}>
                <button type="button" className={styles.row} data-category={entry.category}
                  ref={entry === selected ? selectedRow : null}
                  aria-pressed={entry === selected} onClick={() => selectRow(start + row)}
                  onKeyDown={event => navigateRows(event, start + row)}>
                  <span className={styles.logo}><CredentialMark entry={entry} /></span>
                  <span className="min-w-0">
                    <span className={styles.name}>{entry.listTitle || entry.title}</span>
                    <span className={styles.meta}>
                      {entry.issuer || entry.category}
                      {entry.issued && <> · {entry.issued.match(/\b\d{4}\b/)?.[0] || entry.issued}</>}
                    </span>
                  </span>
                  <FiChevronRight aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          <div className={styles.footer}>
            <span role="status">
              {pages > 1 ? `${range} of ${results.length}` :
                results.length === 1 ? "1 certification" : `${results.length} certifications`}
            </span>
            {pages > 1 && (
              <nav aria-label="Certification pages" className={styles.pages}>
                <button type="button" className={styles.arrow} aria-label="Previous page"
                  onClick={() => setIndex(((page + pages - 1) % pages) * PAGE_SIZE)}><FiChevronLeft /></button>
                {Array.from({ length: pages }, (_, number) => (
                  <button type="button" key={number} aria-label={`Page ${number + 1}`}
                    aria-current={page === number ? "page" : undefined}
                    onClick={() => setIndex(number * PAGE_SIZE)}>
                    {number + 1}
                  </button>
                ))}
                <button type="button" className={styles.arrow} aria-label="Next page"
                  onClick={() => setIndex(((page + 1) % pages) * PAGE_SIZE)}><FiChevronRight /></button>
              </nav>
            )}
          </div>
        </div>

        <div className={styles.feature} data-category={selected.category}>
          <span className="sr-only" aria-live="polite">{selected.title}</span>
          <button type="button" className={styles.preview} onClick={() => setExpanded(true)}
            aria-label={`Expand ${selected.title}`} aria-haspopup="dialog">
            <CertificateImage key={selected.id} entry={selected} preview />
            <span className={styles.expand}><FiMaximize2 aria-hidden="true" /></span>
          </button>
          <div className={styles.bottom}>
            <Skills entry={selected} />
            <div className={styles.actions}>
              <button type="button" className={styles.open} onClick={() => setExpanded(true)} aria-haspopup="dialog">
                View details <FiArrowUpRight aria-hidden="true" />
              </button>
              <VerifyLink entry={selected} />
            </div>
          </div>
        </div>
      </div>

      <dialog ref={dialog} role="dialog" className={styles.dialog} aria-labelledby="credential-dialog-title"
        data-orientation={selected.orientation}
        onClose={() => setExpanded(false)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <div>
          <div className={styles.toolbar}>
            {original && (
              <a href={original} target="_blank" rel="noopener noreferrer">
                {selected.pdf ? "Open original PDF" : "Open original"} <FiExternalLink aria-hidden="true" />
              </a>
            )}
            {selected.courseDetails && (
              <a href={selected.courseDetails} target="_blank" rel="noopener noreferrer">
                Course details <FiExternalLink aria-hidden="true" />
              </a>
            )}
            <button type="button" className={styles.close} aria-label="Close certification details"
              onClick={() => dialog.current.close()}><FiX /></button>
          </div>
          {expanded && <Detail entry={selected} />}
        </div>
      </dialog>
    </section>
  );
}
