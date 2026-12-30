import { useId } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./About.module.css";

export default function AboutCard({ title, illustration, accent, action, summary, onClick, children }) {
  const id = useId();

  return (
    <button
      type="button"
      className={styles.card}
      style={{ "--accent": accent }}
      onClick={onClick}
      aria-haspopup="dialog"
      aria-labelledby={id}
      aria-describedby={`${id}-summary`}
    >
      <span id={id} className={styles.title}>{title}</span>
      <span id={`${id}-summary`} className={styles.summary}>
        <span>{children}</span>
        <span className={styles.compact}>{summary}</span>
      </span>
      <span className={styles.action} aria-hidden="true">
        <span>{action}</span><FiArrowUpRight />
      </span>
      <img className={styles.art} src={illustration} width="512" height="512" alt="" />
    </button>
  );
}
