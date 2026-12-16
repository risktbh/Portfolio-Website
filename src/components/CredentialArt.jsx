import { useId } from "react";
import { FaLinkedin } from "react-icons/fa";
import { FiAward, FiShield } from "react-icons/fi";
import { SiCisco, SiSap } from "react-icons/si";
import ibmLogo from "../assets/ibm-logo.svg";
import styles from "./Certifications.module.css";

export function CredentialMark({ entry }) {
  if (entry.issuer === "SAP Learning") return <SiSap className={styles.sap} aria-hidden="true" />;
  if (entry.issuer === "IBM SkillsBuild") return <img src={ibmLogo} alt="" className={styles.ibm} />;
  if (entry.issuer?.startsWith("Cisco")) return <SiCisco className={styles.cisco} aria-hidden="true" />;
  if (entry.issuer === "LinkedIn Learning") return <FaLinkedin className={styles.linkedin} aria-hidden="true" />;
  if (entry.category === "Cybersecurity") return <FiShield aria-hidden="true" />;
  return <FiAward aria-hidden="true" />;
}

// A decorative subject emblem for entries without a scan of the certificate.
export default function CredentialArt({ entry }) {
  const id = useId();
  return (
    <span className={styles.art} aria-hidden="true">
      <svg viewBox="0 0 540 200" fill="none" width="100%" height="100%">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2=".85" y2="1">
            <stop stopColor="#e0f2fe" />
            <stop offset=".36" stopColor="currentColor" />
            <stop offset=".72" stopColor="#6366f1" />
            <stop offset="1" stopColor="#c4b5fd" />
          </linearGradient>
          <linearGradient id={id + "-face"} x2=".25" y2="1">
            <stop stopColor="#283b68" />
            <stop offset="1" stopColor="#0b122a" />
          </linearGradient>
          <path id={id + "-hex"} d="M0 -70 61 -35 61 35 0 70 -61 35 -61 -35Z" />
        </defs>
        <g transform="translate(270 100)" stroke="currentColor">
          <circle r="93" opacity=".34" strokeDasharray="1 6" strokeWidth="3" />
          <circle r="113" opacity=".15" />
          <circle r="155" opacity=".09" />
          <ellipse rx="215" ry="53" transform="rotate(-12)" opacity=".34" />
          <ellipse rx="187" ry="73" transform="rotate(14)" opacity=".2" />
          <g fill="currentColor" stroke="none">
            {[[149,7,3],[-168,68,2],[-184,-45,2],[103,32,2],[-96,14,3],[211,-68,2],[-231,8,1],[225,31,1],[-123,-74,1]].map(([cx, cy, r]) =>
              <circle key={cx} cx={cx} cy={cy} r={r} />
            )}
            <path d="M-143 -35l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM175 35l1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5z" />
          </g>
          <use href={"#" + id + "-hex"} transform="scale(1.15)" opacity=".32" />
          <use href={"#" + id + "-hex"} fill={`url(#${id}-face)`} stroke={`url(#${id})`} strokeWidth="5" strokeLinejoin="round" />
          <use href={"#" + id + "-hex"} transform="scale(.87)" opacity=".45" />
        </g>
      </svg>
      <span><CredentialMark entry={entry} /></span>
    </span>
  );
}
