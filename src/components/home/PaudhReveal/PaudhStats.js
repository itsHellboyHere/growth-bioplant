import { tr } from "@/i18n/config";
import styles from "./PaudhEnd.module.css";

// 21st.dev "Number Ticker" jaisa — number scroll ke saath 0 se ginte hue badhta hai.
// data-count = kahan tak, data-run = scroll ka hissa jisme ginti chale (PaudhStage chalata hai)
const fmt = (n) => n.toLocaleString("en-IN");

export default function PaudhStats({ lang, stats }) {
  return (
    <ul className={styles.stats}>
      {stats.map((s, i) => {
        const a = 0.74 + i * 0.04;
        return (
          <li key={i} className={styles.stat} data-in={`${a},${a + 0.07}`}>
            <span className={styles.number}>
              {/* Bina JS ke bhi asli number (SEO + reduced motion) */}
              <span data-count={s.to} data-run={`${a},${a + 0.14}`}>
                {fmt(s.to)}
              </span>
              {s.suffix}
            </span>
            <span className={styles.statLabel}>{tr(s.label, lang)}</span>
          </li>
        );
      })}
    </ul>
  );
}
