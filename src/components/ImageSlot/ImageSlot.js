import Image from "next/image";
import styles from "./ImageSlot.module.css";

// src hai to asli image, nahi to placeholder (gradient + label) — GPT images aane tak
// tone: "sage" | "blush" | "butter"
export default function ImageSlot({ src, alt, placeholder, tone = "sage", sizes = "100vw", priority = false, className = "" }) {
  if (src) {
    return (
      <div className={`${styles.slot} ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={styles.img} />
      </div>
    );
  }
  return (
    <div className={`${styles.slot} ${styles.placeholder} ${styles[tone]} ${className}`} role="img" aria-label={alt}>
      <svg viewBox="0 0 64 64" aria-hidden="true" className={styles.leaf}>
        <path d="M32 58V30m0 0c0-12 8-20 22-22-1 14-9 22-22 22Zm0 6C32 26 25 19 12 18c1 12 8 18 20 18Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {placeholder ? <span className={styles.label}>{placeholder}</span> : null}
    </div>
  );
}
