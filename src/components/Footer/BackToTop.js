"use client";

import styles from "./BackToTop.module.css";

// Smooth scroll upar (reduce-motion pe seedha)
export default function BackToTop({ label, tone = "light" }) {
  const onClick = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <button type="button" className={`${styles.button} ${tone === "dark" ? styles.dark : ""}`} onClick={onClick}>
      <span className={styles.label}>{label}</span>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 13V3M4 7l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
