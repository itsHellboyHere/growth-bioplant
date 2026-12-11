"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, LOCALE_LABELS, localize, stripLocale } from "@/i18n/config";
import styles from "./LangSwitch.module.css";

// Apple-style segmented switch: हिं | EN — sliding thumb ke saath
export default function LangSwitch({ lang }) {
  const pathname = usePathname() || "/";
  const { path } = stripLocale(pathname);
  const activeIndex = LOCALES.indexOf(lang);

  return (
    <nav className={styles.switch} aria-label="Language / भाषा">
      <span
        className={styles.thumb}
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
        aria-hidden="true"
      />
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={localize(l, path)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          aria-label={LOCALE_LABELS[l].name}
          className={`${styles.option} ${l === lang ? styles.active : ""}`}
          scroll={false}
        >
          <span className={styles.label}>{LOCALE_LABELS[l].short}</span>
        </Link>
      ))}
    </nav>
  );
}
