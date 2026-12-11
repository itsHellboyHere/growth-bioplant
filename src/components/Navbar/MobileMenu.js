"use client";

import Link from "next/link";
import { localize, tr } from "@/i18n/config";
import { NAV_CALL, NAV_TEXT } from "@/content/nav";
import CallButton from "@/components/CallButton/CallButton";
import { site } from "@/lib/site";
import styles from "./MobileMenu.module.css";

// Full-screen menu — menu button ke corner se circle reveal, links ek-ek karke aate hain
export default function MobileMenu({ lang, open, items, activeHref, onNavigate }) {
  return (
    <div
      id="mobile-menu"
      className={styles.sheet}
      data-open={open || undefined}
      aria-hidden={!open}
      inert={!open}
    >
      <div className={styles.glow} aria-hidden="true" />

      <nav className={styles.nav} aria-label={tr(NAV_TEXT.main, lang)}>
        <ol className={styles.list}>
          {items.map((item, i) => {
            const active = item.href === activeHref;
            return (
              <li key={item.href} className={styles.item} style={{ "--i": i }}>
                <Link
                  href={localize(lang, item.href)}
                  aria-current={active ? "page" : undefined}
                  className={`${styles.link} ${active ? styles.active : ""}`}
                  onClick={onNavigate}
                >
                  <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.label}>{tr(item.label, lang)}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.arrow}>
                    <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className={styles.footer} style={{ "--i": items.length }}>
        <CallButton lang={lang} variant="block" label={tr(NAV_CALL, lang)} onClick={onNavigate} />
        <p className={styles.meta}>
          {site.name} · {tr(NAV_TEXT.est, lang)} {site.foundedYear}
        </p>
      </div>
    </div>
  );
}
