import Link from "next/link";
import { tr, localize } from "@/i18n/config";
import styles from "./GrowIntro.module.css";

// Page ka upar wala hissa — breadcrumb, "हमारी प्रक्रिया" pill, bada heading, chhota parichay, scroll ishara
export default function GrowIntro({ lang, t, crumbs }) {
  return (
    <header className={styles.intro}>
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
        {tr(t.lead, lang)} <span className={styles.accent}>{tr(t.accent, lang)}</span>
      </h1>

      <p className={styles.text}>{tr(t.text, lang)}</p>

      <p className={styles.hint} aria-hidden="true">
        <span className={styles.label}>{tr(t.hint, lang)}</span>
        <span className={styles.mouse}>
          <span className={styles.wheel} />
        </span>
      </p>
    </header>
  );
}
