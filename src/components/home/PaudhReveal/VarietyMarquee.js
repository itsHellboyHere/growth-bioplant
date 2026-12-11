import { tr } from "@/i18n/config";
import styles from "./PaudhEnd.module.css";

// 21st.dev "Marquee" jaisa — paudhon ke naam ki patti, bina ruke chalti (hover pe rukti).
// Do copy → -50% tak chalao → jod dikhta nahi. Doosri copy screen reader se chhupi.
export default function VarietyMarquee({ lang, items }) {
  const row = (hidden) => (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {items.map((v, i) => (
        <li key={i} className={styles.chip}>
          <span className={`${styles.chipDot} ${styles[v.tone]}`} aria-hidden="true" />
          <span className={styles.label}>{tr(v, lang)}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={styles.marquee} data-in="0.82,0.9">
      <div className={styles.track}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
