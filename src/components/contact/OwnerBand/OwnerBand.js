import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import PhoneIcon from "@/components/CallButton/PhoneIcon";
import styles from "./OwnerBand.module.css";

// "मालिक से मिलिए" — chauda band: baayein photo (arch), beech mein naam + baat, peeche nursery ki halki photo
// t.placeholder = true → "नमूना" tag (asli details aane tak)
export default function OwnerBand({ lang, t }) {
  const L = (v) => tr(v, lang);
  return (
    <section className={styles.wrap} aria-labelledby="owner-title">
      <div className={styles.band}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.backdrop} src={t.backdrop} alt="" loading="lazy" />
        <span className={styles.shade} aria-hidden="true" />

        <div className={styles.photoWrap}>
          <span className={styles.arch} aria-hidden="true" />
          {t.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={styles.photo} src={t.photo} alt={L(t.name)} loading="lazy" />
          ) : (
            <span className={styles.monogram} aria-hidden="true">
              {t.initials}
            </span>
          )}
          <span className={styles.since}>
            <span className={styles.label}>{L(t.since).replace("{y}", site.foundedYear)}</span>
          </span>
        </div>

        <div className={styles.body}>
          <p className={styles.kicker}>
            {L(t.kicker)}
            {t.placeholder && (
              <span className={styles.sample}>
                <span className={styles.label}>{L(t.sample)}</span>
              </span>
            )}
          </p>
          <h2 id="owner-title" className={styles.name}>
            {L(t.name)}
          </h2>
          <p className={styles.role}>{L(t.role)}</p>
          <p className={styles.note}>{L(t.note)}</p>
          <a className={styles.call} href={site.contact.phoneHref}>
            <PhoneIcon className={styles.icon} />
            <span className={styles.label}>
              {L(t.call)} · {site.contact.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
