import Link from "next/link";
import { tr, localize } from "@/i18n/config";
import OwnerCard from "../OwnerCard/OwnerCard";
import styles from "./ContactHero.module.css";

// Upar: baayein heading + parichay + pills, daayein "मालिक से मिलिए" card
export default function ContactHero({ lang, t, owner, crumbs }) {
  return (
    <header className={styles.hero}>
      <div className={styles.copy}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href={localize(lang, "/")}>{tr(crumbs.home, lang)}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{tr(crumbs.page, lang)}</span>
        </nav>
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.label}>{tr(t.eyebrow, lang)}</span>
        </p>
        <h1 className={styles.title}>
          {tr(t.lead, lang)}
          <br />
          <span className={styles.accent}>{tr(t.accent, lang)}</span>
        </h1>
        <p className={styles.text}>{tr(t.text, lang)}</p>
        <ul className={styles.pills}>
          {t.pills.map((p) => (
            <li key={p.en} className={styles.pill}>
              <span className={styles.check} aria-hidden="true">
                ✓
              </span>
              <span className={styles.label}>{tr(p, lang)}</span>
            </li>
          ))}
        </ul>
      </div>
      <OwnerCard lang={lang} t={owner} />
    </header>
  );
}
