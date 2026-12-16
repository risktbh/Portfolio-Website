import { useRef, useState } from "react";
import { FiCalendar, FiChevronLeft, FiChevronRight, FiExternalLink, FiMaximize2, FiX } from "react-icons/fi";
import { certifications } from "../data/certifications";
import BorderBeam from "./BorderBeam";
import CredentialArt, { CredentialMark } from "./CredentialArt";
import styles from "./Certifications.module.css";

const PAGE_SIZE = 4;
const categories = ["All", ...new Set(certifications.map(item => item.category))];

function Detail({ entry, onExpand }) {
  const [imageFailed, setImageFailed] = useState(false);
  const preview = onExpand ? entry.thumbnail || entry.image : entry.image || entry.thumbnail;
  const hasImage = preview && !imageFailed;
  const visual = hasImage ? (
    <img
      src={preview}
      alt={`Certificate for ${entry.title}`}
      className={styles.scan}
      onError={() => setImageFailed(true)}
    />
  ) : <CredentialArt entry={entry} />;

  return (
    <article className={styles.detail} data-category={entry.category}>
      {onExpand ? (
        <button type="button" className={styles.preview} onClick={onExpand}
          aria-label={`Expand ${entry.title}`} aria-haspopup="dialog">
          {visual}
          <span className={styles.expand}><FiMaximize2 aria-hidden="true" /></span>
        </button>
      ) : <div className={styles.document}>{visual}</div>}
      <div className={styles.copy}>
        <div className={styles.byline}>
          <p className={styles.category}>
            {[entry.issuer, entry.category].filter(Boolean).join(" · ")}
          </p>
          {entry.issued && <span className={styles.date}>
            <FiCalendar aria-hidden="true" /><span className="sr-only">Issued </span>{entry.issued}
          </span>}
        </div>
        <h3 id={onExpand ? "selected-credential" : "credential-dialog-title"}>{entry.title}</h3>
        {(entry.expires || entry.credentialId) && (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-300">
            {entry.expires && <span>Expires {entry.expires}</span>}
            {entry.credentialId && <span>Credential ID {entry.credentialId}</span>}
          </div>
        )}
        <p className={styles.description}>{entry.description}</p>
        <div className={styles.bottom}>
          <div className="flex flex-wrap gap-2">
            {entry.skills.map(skill => <span className={styles.skill} key={skill}>{skill}</span>)}
          </div>
          {entry.verifyUrl?.startsWith("https://") && (
            <a className={styles.verify} href={entry.verifyUrl} target="_blank" rel="noopener noreferrer"
              aria-label={`Verify credential for ${entry.title}`}>
              Verify <FiExternalLink aria-hidden="true" />
            </a>
          )}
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
  const results = category === "All" ? certifications : certifications.filter(item => item.category === category);
  const page = Math.floor(index / PAGE_SIZE);
  const pages = Math.ceil(results.length / PAGE_SIZE);
  const start = page * PAGE_SIZE;
  const rows = results.slice(start, start + PAGE_SIZE);
  const selected = results[index];
  const original = selected.pdf || selected.image || selected.thumbnail;
  const range = rows.length === 1 ? start + 1 : `${start + 1}–${start + rows.length}`;

  function expand() {
    setExpanded(true);
    dialog.current.showModal();
  }

  function selectRow(row) {
    setIndex(start + row);
    if (window.matchMedia("(max-width: 767px)").matches) expand();
  }

  return (
    <section id="certifications" aria-labelledby="certifications-title" className={styles.section}>
      <div className={styles.surface}>
        <div className={styles.header}>
          <h2 id="certifications-title" className="text-3xl lg:text-4xl xl:text-[42px] font-extrabold tracking-tight text-white">
            Certifications
          </h2>
          <div className={styles.filters} role="group" aria-label="Filter certifications">
            {categories.map(name => (
              <button type="button" key={name} aria-pressed={name === category}
                onClick={() => { setCategory(name); setIndex(0); }}>
                {name}{name === "All" && <span>{certifications.length}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.layout}>
          <div className={styles.feature} aria-live="polite" aria-atomic="true">
            <BorderBeam className="h-full" duration={9} size={150}>
              <Detail key={selected.id} entry={selected} onExpand={expand} />
            </BorderBeam>
          </div>

          <div className={styles.browser}>
            <ul className={styles.list} aria-label="Certifications">
              {rows.map((entry, row) => (
                <li key={entry.id}>
                  <button type="button" className={styles.row} data-category={entry.category}
                    aria-pressed={entry === selected} onClick={() => selectRow(row)}>
                    <span className={styles.logo}><CredentialMark entry={entry} /></span>
                    <span className="min-w-0">
                      <span className={styles.name}>{entry.listTitle || entry.title}</span>
                      <span className={styles.meta}>
                        {entry.issuer || entry.category}
                        {entry.issued && <> · <span className="whitespace-nowrap">{entry.issued}</span></>}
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
                  <button type="button" disabled={page === 0} aria-label="Previous page"
                    onClick={() => setIndex(start - PAGE_SIZE)}><FiChevronLeft /></button>
                  {Array.from({ length: pages }, (_, number) => (
                    <button type="button" key={number} aria-label={`Page ${number + 1}`}
                      aria-current={page === number ? "page" : undefined}
                      onClick={() => setIndex(number * PAGE_SIZE)}>
                      {number + 1}
                    </button>
                  ))}
                  <button type="button" disabled={page === pages - 1} aria-label="Next page"
                    onClick={() => setIndex(start + PAGE_SIZE)}><FiChevronRight /></button>
                </nav>
              )}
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
