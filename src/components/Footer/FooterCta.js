import Image from "next/image";
import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import { FOOTER as T } from "@/content/footer";
import CallButton from "@/components/CallButton/CallButton";
import WhatsAppIcon from "./WhatsAppIcon";
import styles from "./FooterCta.module.css";

// Photo ke upar bada CTA + side mein glass "visit card"
export default function FooterCta({ lang }) {
  const { contact } = site;
  return (
    <section className={styles.cta}>
      <Image
        src={T.image.src}
        alt={tr(T.image.alt, lang)}
        fill
        sizes="(min-width: 1400px) 1400px, 100vw"
        className={styles.photo}
      />
      <div className={styles.shade} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLabel}>{tr(T.cta.eyebrow, lang)}</span>
          </p>
          <h2 className={styles.title}>
            {tr(T.cta.titleLead, lang)} <span className={styles.accent}>{tr(T.cta.titleAccent, lang)}</span>
          </h2>
          <p className={styles.text}>{tr(T.cta.text, lang)}</p>
          <div className={styles.actions}>
            <CallButton lang={lang} label={tr(T.cta.call, lang)} />
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
              <WhatsAppIcon className={styles.waIcon} />
              <span className={styles.label}>{tr(T.cta.whatsapp, lang)}</span>
            </a>
          </div>
        </div>

        <div className={styles.visit}>
          <p className={styles.visitTitle}>{tr(T.visit.title, lang)}</p>
          <dl className={styles.visitList}>
            <div>
              <dt>{tr(T.visit.hours, lang)}</dt>
              <dd>{tr(contact.hours, lang)}</dd>
            </div>
            <div>
              <dt>{tr(T.visit.address, lang)}</dt>
              <dd>{tr(contact.address, lang)}</dd>
            </div>
          </dl>
          <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className={styles.directions}>
            <span className={styles.label}>{tr(T.visit.directions, lang)}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
