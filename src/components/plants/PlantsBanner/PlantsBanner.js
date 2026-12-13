import Link from "next/link";
import { tr, localize } from "@/i18n/config";
import Icon from "../Icon";
import styles from "./PlantsBanner.module.css";

// Listing ka upar wala banner — breadcrumb, naam, parichay, bharose ki patti, 3 paudhon ka collage
export default function PlantsBanner({ lang, t }) {
  return (
    <header className={styles.banner}>
      <div className={styles.copy}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href={localize(lang, "/")}>{tr(t.crumbs.home, lang)}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{tr(t.crumbs.plants, lang)}</span>
        </nav>
        <h1 className={styles.title}>{tr(t.title, lang)}</h1>
        <p className={styles.intro}>{tr(t.intro, lang)}</p>
      </div>

      <div className={styles.collage} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.c1} src="/images/plants/guava.webp" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.c2} src="/images/plants/eucalyptus.webp" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.c3} src="/images/plants/teak.webp" alt="" />
      </div>

      <ul className={styles.trust}>
        {t.trust.map((item) => (
          <li key={item.icon} className={styles.trustItem}>
            <span className={styles.trustIcon}>
              <Icon name={item.icon} />
            </span>
            <span className={styles.trustText}>{tr(item.text, lang)}</span>
          </li>
        ))}
      </ul>
    </header>
  );
}
