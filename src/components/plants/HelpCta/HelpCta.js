import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import PhoneIcon from "@/components/CallButton/PhoneIcon";
import { waHref } from "@/lib/plants";
import styles from "./HelpCta.module.css";

// "समझ नहीं आ रहा?" — muft salah: call + WhatsApp
export default function HelpCta({ lang, t }) {
  return (
    <section className={styles.help}>
      <div className={styles.box}>
        <div className={styles.text}>
          <h2 className={styles.title}>{tr(t.title, lang)}</h2>
          <p className={styles.sub}>{tr(t.text, lang)}</p>
        </div>
        <div className={styles.actions}>
          <a className={styles.wa} href={waHref(tr(t.waText, lang))} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className={styles.icon} />
            <span className={styles.label}>{tr(t.whatsapp, lang)}</span>
          </a>
          <a className={styles.call} href={site.contact.phoneHref}>
            <PhoneIcon className={styles.icon} />
            <span className={styles.label}>
              {tr(t.call, lang)} · {site.contact.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
