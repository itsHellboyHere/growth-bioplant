import { tr } from "@/i18n/config";
import styles from "./ContactFaq.module.css";

// Do column FAQ (LN jaisa) — baayein heading, daayein khulne wale sawal (bina JS, <details>)
export default function ContactFaq({ lang, t }) {
  const L = (v) => tr(v, lang);
  return (
    <section className={styles.wrap} aria-labelledby="faq-title">
      <div className={styles.head}>
        <p className={styles.eyebrow}>{L(t.eyebrow)}</p>
        <h2 id="faq-title" className={styles.title}>
          {L(t.title)}
        </h2>
      </div>
      <div className={styles.list}>
        {t.items.map((it, i) => (
          <details key={it.q.en} className={styles.item} name="contact-faq" open={i === 0}>
            <summary className={styles.q}>
              <span>{L(it.q)}</span>
              <span className={styles.plus} aria-hidden="true" />
            </summary>
            <p className={styles.a}>{L(it.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
