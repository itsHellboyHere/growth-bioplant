import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import { FOOTER as T } from "@/content/footer";
import CallButton from "@/components/CallButton/CallButton";
import FooterLinks from "./FooterLinks";
import FooterBottom from "./FooterBottom";
import WhatsAppIcon from "./WhatsAppIcon";
import styles from "./FooterCompact.module.css";

// Option B — gehra rounded-top panel: CTA patti → links → bada wordmark → bottom bar
export default function FooterCompact({ lang, year }) {
  const { contact } = site;
  return (
    <footer className={styles.footer}>
      <div className={styles.panel}>
        <div className={styles.glow} aria-hidden="true" />

        <div className={styles.strip}>
          <div className={styles.stripCopy}>
            <p className={styles.stripTitle}>{tr(T.strip.title, lang)}</p>
            <p className={styles.stripText}>{tr(T.strip.text, lang)}</p>
          </div>
          <div className={styles.stripActions}>
            <CallButton lang={lang} label={tr(T.cta.call, lang)} />
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
              <WhatsAppIcon className={styles.waIcon} />
              <span className={styles.label}>{tr(T.cta.whatsapp, lang)}</span>
            </a>
          </div>
        </div>

        <FooterLinks lang={lang} tone="dark" />

        {/* Container units (cqw): har screen pe poori chaudai — Safari mein bhi */}
        <div className={styles.wordWrap} aria-hidden="true">
          <span className={styles.word}>Growth Bioplant</span>
        </div>

        <FooterBottom lang={lang} year={year} tone="dark" />
      </div>
    </footer>
  );
}
