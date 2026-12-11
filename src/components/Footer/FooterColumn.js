"use client";

import { useId, useState } from "react";
import styles from "./FooterColumn.module.css";

// Link column — phone pe accordion (tap se khule), desktop pe hamesha khula
export default function FooterColumn({ title, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={styles.column} data-open={open || undefined}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={styles.title}>{title}</span>
        <span className={styles.chevron} aria-hidden="true" />
      </button>
      <div id={id} className={styles.panel}>
        <ul className={styles.list}>{children}</ul>
      </div>
    </div>
  );
}
