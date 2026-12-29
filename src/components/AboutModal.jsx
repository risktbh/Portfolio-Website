import { useLayoutEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import styles from "./AboutModal.module.css";

export default function AboutModal({ className, titleId, onClose, children }) {
  const dialog = useRef(null);

  useLayoutEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      role="dialog"
      aria-labelledby={titleId}
      className={`${styles.dialog} ${className}`}
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
        <FiX aria-hidden="true" />
      </button>
      <div className={styles.scroll} tabIndex={0}>
        {children}
      </div>
    </dialog>
  );
}
