import styles from "./GrowShowcase.module.css";

// Ek chapter: upar bada "01 कलम" (gamle ke peeche), baayein bada vaakya, daayein jaankari + pills
export default function ChapterLayer({ range, num, name, lead, title, text, chips }) {
  return (
    <div className={styles.chapter} data-in={range.join(",")}>
      <h2 className={styles.chapterHead}>
        <span className={styles.chapterNum}>{num}</span> {name}
      </h2>
      <p className={styles.chapterLead}>{lead}</p>
      <div className={styles.chapterInfo}>
        <h3 className={styles.infoTitle}>{title}</h3>
        <p className={styles.infoText}>{text}</p>
        <ul className={styles.chips}>
          {chips.map((c) => (
            <li key={c} className={styles.chip}>
              <span className={styles.chipDot} aria-hidden="true" />
              <span className={styles.label}>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
