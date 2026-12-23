import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import GlassCards from "./GlassCards";
import styles from "./ContactSplit.module.css";

// Baayein: nursery ki badi photo, mitti ka gradient, bada heading, neeche glass cards
export default function HeroPanel({ lang, t }) {
  const L = (v) => tr(v, lang);
  const cards = [
    { icon: "phone", title: L(t.cards.call), value: site.contact.phone, sub: L(t.cards.callSub), href: site.contact.phoneHref },
    { icon: "chat", title: L(t.cards.wa), value: site.contact.phoneDisplay, sub: L(t.cards.waSub), href: site.contact.whatsappHref, external: true },
    { icon: "pin", title: L(t.cards.visit), value: L(site.contact.address), sub: L(site.contact.hours) },
  ];
  return (
    <div className={styles.panel}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.panelImg} src={t.image} alt={L(t.imageAlt)} fetchPriority="high" />
      <span className={styles.panelShade} aria-hidden="true" />

      <div className={styles.panelTop}>
        <p className={styles.panelEyebrow}>
          <span className={styles.panelDot} aria-hidden="true" />
          <span className={styles.label}>{L(t.eyebrow)}</span>
        </p>
        <h1 className={styles.panelTitle}>
          <span className={styles.panelLead}>{L(t.lead)}</span>{" "}
          <span className={styles.panelAccent}>{L(t.accent)}</span>
        </h1>
        <p className={styles.panelText}>{L(t.text)}</p>
      </div>

      <GlassCards cards={cards} />
    </div>
  );
}
