import { tr } from "@/i18n/config";
import styles from "./PlantsHero.module.css";

// Plants page ka upar wala hissa — baayein text + kood-link, daayein tairta yूकेलिप्टस + clone chips
export default function PlantsHero({ lang, t, codes }) {
  return (
    <section className={styles.hero} aria-labelledby="plants-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.label}>{tr(t.eyebrow, lang)}</span>
        </p>
        <h1 id="plants-title" className={styles.title}>
          {tr(t.lead, lang)} <span className={styles.accent}>{tr(t.accent, lang)}</span>
        </h1>
        <p className={styles.text}>{tr(t.text, lang)}</p>
        <div className={styles.jumps}>
          <a className={styles.jumpMain} href="#clones">
            <span className={styles.label}>{tr(t.jumpLab, lang)}</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a className={styles.jump} href="#catalog">
            <span className={styles.label}>{tr(t.jumpAll, lang)}</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className={styles.visual} aria-hidden="true">
        <span className={styles.ring} />
        <span className={styles.ring2} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.plant} src="/images/plants/eucalyptus.webp" alt="" width="867" height="1300" />
        {codes.map((c, i) => (
          <span key={c} className={styles.chip} data-i={i}>
            {c}
          </span>
        ))}
      </div>
    </section>
  );
}
