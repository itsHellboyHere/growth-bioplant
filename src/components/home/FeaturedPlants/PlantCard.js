import Image from "next/image";
import Link from "next/link";
import { localize, tr } from "@/i18n/config";
import { HOME } from "@/content/home";
import CallButton from "@/components/CallButton/CallButton";
import SoilBurst from "./SoilBurst";
import styles from "./PlantCard.module.css";

// Ek plant card — gradient background (theme) + transparent plant image
// size: "wide" (default thoda bada) | "narrow"
export default function PlantCard({ lang, item, index }) {
  const t = HOME.featured;
  return (
    <article
      className={`${styles.card} ${styles[item.theme]} ${styles[item.size]}`}
      style={{ "--i": index }}
      aria-labelledby={`plant-${item.slug}`}
    >
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.content}>
        <p className={styles.eyebrow}>
          <span className={styles.num}>{String(index + 1).padStart(2, "0")}</span>
          <span className={styles.eyebrowText}>
            <span className={styles.label}>{tr(item.eyebrow, lang)}</span>
          </span>
        </p>
        <h3 id={`plant-${item.slug}`} className={styles.name}>
          {tr(item.name, lang)}
        </h3>
        <p className={styles.text}>{tr(item.text, lang)}</p>

        <ul className={styles.tags}>
          {item.tags.map((tag) => (
            <li key={tag.en} className={styles.tag}>
              <span className={styles.label}>{tr(tag, lang)}</span>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <CallButton lang={lang} variant="compact" label={tr(t.order, lang)} />
          <Link
            href={localize(lang, item.href)}
            className={styles.details}
            aria-label={`${tr(t.details, lang)} — ${tr(item.name, lang)}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      <div className={styles.media}>
        <span className={styles.ground} aria-hidden="true" />
        <Image
          src={item.image}
          alt={tr(item.name, lang)}
          width={870}
          height={1300}
          sizes="(min-width: 900px) 34vw, 70vw"
          className={styles.plant}
          data-soil-origin
        />
      </div>

      {/* Hover pe mitti uchhalti hai + jaadu ke kan */}
      <SoilBurst />
    </article>
  );
}
