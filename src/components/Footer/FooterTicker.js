import { tr } from "@/i18n/config";
import { FOOTER as T } from "@/content/footer";
import styles from "./FooterTicker.module.css";

// Terracotta chalti patti — list do baar, taaki loop bina jhatke chale
export default function FooterTicker({ lang }) {
  const items = T.ticker.map((t) => tr(t, lang));
  return (
    <div className={styles.ticker} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <div key={copy} className={styles.group}>
            {items.map((text) => (
              <span key={`${copy}-${text}`} className={styles.item}>
                <svg viewBox="0 0 24 24" className={styles.leaf}>
                  <path d="M12 21v-8m0 0c0-4.5 3-7.5 8-8-.3 5-3.4 8-8 8Zm0 2c0-4-2.6-6.6-7-7 .3 4.3 2.9 7 7 7Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
