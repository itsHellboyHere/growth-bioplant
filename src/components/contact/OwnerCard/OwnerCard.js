import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import PhoneIcon from "@/components/CallButton/PhoneIcon";
import styles from "./OwnerCard.module.css";

// "मालिक से मिलिए" — photo, naam, kaam, unki baat, kab se, seedha call
// t.placeholder = true → "नमूना" tag (asli details aane tak)
export default function OwnerCard({ lang, t }) {
  return (
    <aside className={styles.card} aria-label={tr(t.kicker, lang)}>
      {t.placeholder && (
        <span className={styles.sample}>
          <span className={styles.label}>{tr(t.sample, lang)}</span>
        </span>
      )}

      <div className={styles.photoWrap}>
        <span className={styles.arch} aria-hidden="true" />
        {t.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={styles.photo} src={t.photo} alt={tr(t.name, lang)} width="320" height="400" />
        ) : (
          <span className={styles.monogram} aria-hidden="true">
            {t.initials}
          </span>
        )}
        <span className={styles.since}>
          <span className={styles.label}>
            {tr(t.since, lang).replace("{y}", site.foundedYear)}
          </span>
        </span>
      </div>

      <div className={styles.body}>
        <p className={styles.kicker}>{tr(t.kicker, lang)}</p>
        <h2 className={styles.name}>{tr(t.name, lang)}</h2>
        <p className={styles.role}>{tr(t.role, lang)}</p>
        <p className={styles.note}>{tr(t.note, lang)}</p>
        <a className={styles.call} href={site.contact.phoneHref}>
          <PhoneIcon className={styles.icon} />
          <span className={styles.label}>
            {tr(t.call, lang)} · {site.contact.phoneDisplay}
          </span>
        </a>
      </div>
    </aside>
  );
}
