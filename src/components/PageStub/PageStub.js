import Link from "next/link";
import { localize, tr } from "@/i18n/config";
import { PAGES } from "@/content/pages";
import styles from "./PageStub.module.css";

// Jab tak asli page design nahi hota — saaf placeholder
export default function PageStub({ lang, page }) {
  const t = PAGES.stub;
  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>{tr(t.eyebrow, lang)}</p>
      <h1 className={styles.title}>{tr(page.title, lang)}</h1>
      <p className={styles.text}>{tr(t.text, lang)}</p>
      <Link href={localize(lang, "/")} className={styles.back}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M13 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className={styles.label}>{tr(t.back, lang)}</span>
      </Link>
    </main>
  );
}
