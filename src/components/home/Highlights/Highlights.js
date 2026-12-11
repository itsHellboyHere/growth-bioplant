import { tr } from "@/i18n/config";
import { HOME } from "@/content/home";
import HighlightIcon from "./HighlightIcon";
import styles from "./Highlights.module.css";

// Ad wale 4 points — स्वस्थ पौधे · अधिक उत्पादन · व्यावसायिक खेती · कृषि वानिकी
export default function Highlights({ lang }) {
  const t = HOME.highlights;
  return (
    <section className={styles.section} aria-labelledby="highlights-title">
      <div className={styles.head}>
        <p className={styles.eyebrow}>{tr(t.eyebrow, lang)}</p>
        <h2 id="highlights-title" className={styles.title}>
          {tr(t.title, lang)}
        </h2>
      </div>

      <ul className={styles.grid}>
        {t.items.map((item, i) => (
          <li key={item.icon} className={styles.card} style={{ "--i": i }}>
            <span className={styles.iconWrap}>
              <HighlightIcon name={item.icon} className={styles.icon} />
            </span>
            <h3 className={styles.cardTitle}>{tr(item.title, lang)}</h3>
            <p className={styles.cardText}>{tr(item.text, lang)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
