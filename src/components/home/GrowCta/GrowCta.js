import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import { HOME } from "@/content/home";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import PhoneIcon from "@/components/CallButton/PhoneIcon";
import CtaStage from "./CtaStage";
import SaplingField from "./SaplingField";
import Fireflies from "./Fireflies";
import CtaInfo from "./CtaInfo";
import styles from "./GrowCta.module.css";

// "भोर का खेत" — home ka aakhri CTA.
// Scroll pe aasmaan subah ka hota hai, suraj uthta hai, yूकेलिप्टस ke paudhe ugte hain.
export default function GrowCta({ lang }) {
  const t = HOME.cta;
  const wa = `${site.contact.whatsappHref}?text=${encodeURIComponent(tr(t.waText, lang))}`;
  return (
    <CtaStage>
      <div className={styles.sky} aria-hidden="true" />
      <div className={styles.sun} aria-hidden="true" />
      <Fireflies />

      <div className={styles.content}>
        <p className={styles.eyebrow} data-rise="">
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.label}>{tr(t.eyebrow, lang)}</span>
        </p>
        <h2 id="cta-title" className={styles.title} data-rise="">
          {tr(t.lead, lang)} <span className={styles.accent}>{tr(t.accent, lang)}</span>
        </h2>
        <p className={styles.line} data-rise="">
          {tr(t.line, lang)}
        </p>

        <div className={styles.actions} data-rise="">
          <a className={styles.wa} href={wa} target="_blank" rel="noopener noreferrer" data-magnetic="">
            <span className={styles.waGlow} aria-hidden="true" />
            <WhatsAppIcon className={styles.btnIcon} />
            <span className={styles.label}>{tr(t.whatsapp, lang)}</span>
          </a>
          <a className={styles.call} href={site.contact.phoneHref} data-magnetic="">
            <PhoneIcon className={styles.btnIcon} />
            <span className={styles.label}>
              {tr(t.call, lang)} · {site.contact.phoneDisplay}
            </span>
          </a>
        </div>

        <CtaInfo lang={lang} info={t.info} />
      </div>

      <SaplingField />
    </CtaStage>
  );
}
