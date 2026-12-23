import styles from "./GrowShowcase.module.css";

// Pehli screen (gehri mitti): neeche-baayein bada heading — gamla uske upar khada (Klimt "Where Art Meets Wine")
export default function HeroLayer({ range, lead, accent, text, hint }) {
  return (
    <div className={styles.hero} data-in={range.join(",")}>
      <h1 className={styles.heroTitle}>
        <span className={styles.heroLine}>{lead}</span>{" "}
        <span className={`${styles.heroLine} ${styles.heroAccent}`}>{accent}</span>
      </h1>
      <p className={styles.heroText}>{text}</p>
      <p className={styles.heroHint} aria-hidden="true">
        <span className={styles.label}>{hint}</span>
        <span className={styles.hintLine} />
      </p>
    </div>
  );
}
