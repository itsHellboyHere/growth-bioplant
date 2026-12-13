import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import styles from "./GrowCta.module.css";

// Neeche glass patti: pata (+ rasta), phone, bikri
function Pin() {
  return (
    <svg viewBox="0 0 24 24" className={styles.infoIcon} aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}
function Phone() {
  return (
    <svg viewBox="0 0 24 24" className={styles.infoIcon} aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}
function Truck() {
  return (
    <svg viewBox="0 0 24 24" className={styles.infoIcon} aria-hidden="true">
      <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </svg>
  );
}

export default function CtaInfo({ lang, info }) {
  return (
    <ul className={styles.info} data-rise="">
      <li className={styles.infoItem}>
        <Pin />
        <span className={styles.infoText}>
          <span className={styles.infoLabel}>{tr(info.address, lang)}</span>
          <span className={styles.infoValue}>{tr(site.contact.address, lang)}</span>
          <a className={styles.infoLink} href={site.contact.mapsHref} target="_blank" rel="noopener noreferrer">
            {tr(info.directions, lang)} →
          </a>
        </span>
      </li>
      <li className={styles.infoItem}>
        <Phone />
        <span className={styles.infoText}>
          <span className={styles.infoLabel}>{tr(info.phone, lang)}</span>
          <a className={styles.infoValue} href={site.contact.phoneHref}>
            {site.contact.phone}
          </a>
        </span>
      </li>
      <li className={styles.infoItem}>
        <Truck />
        <span className={styles.infoText}>
          <span className={styles.infoLabel}>{tr(info.sale, lang)}</span>
          <span className={styles.infoValue}>{tr(info.saleValue, lang)}</span>
        </span>
      </li>
    </ul>
  );
}
