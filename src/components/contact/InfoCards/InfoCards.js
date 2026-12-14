import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import Icon from "@/components/plants/Icon";
import styles from "./InfoCards.module.css";

// 4 chhote card — फ़ोन · WhatsApp · पता · समय (+ बिक्री)
export default function InfoCards({ lang, t }) {
  const L = (v) => tr(v, lang);
  const wa = `${site.contact.whatsappHref}`;
  const cards = [
    { icon: "phone", title: L(t.phone), value: site.contact.phone, sub: L(t.phoneSub), href: site.contact.phoneHref },
    { icon: "chat", title: L(t.whatsapp), value: site.contact.phoneDisplay, sub: L(t.whatsappSub), href: wa, external: true },
    { icon: "pin", title: L(t.address), value: L(site.contact.address) },
    { icon: "clock", title: L(t.hours), value: L(site.contact.hours), sub: L(t.saleText) },
  ];
  return (
    <section className={styles.wrap} aria-labelledby="info-title">
      <h2 id="info-title" className={styles.title}>
        {L(t.title)}
      </h2>
      <ul className={styles.grid}>
        {cards.map((c) => {
          const inner = (
            <>
              <span className={styles.icon}>
                <Icon name={c.icon} />
              </span>
              <span className={styles.cardTitle}>{c.title}</span>
              <span className={styles.value}>{c.value}</span>
              {c.sub && <span className={styles.sub}>{c.sub}</span>}
            </>
          );
          return (
            <li key={c.icon}>
              {c.href ? (
                <a
                  className={`${styles.card} ${styles.link}`}
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {inner}
                  <span className={styles.arrow} aria-hidden="true">
                    <Icon name="arrow" />
                  </span>
                </a>
              ) : (
                <div className={styles.card}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
