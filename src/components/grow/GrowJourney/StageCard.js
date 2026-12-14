import styles from "./GrowJourney.module.css";

// Ek chapter ka text — data-step se JourneyStage isko active/inactive karta hai
export default function StageCard({ index, total, stepLabel, title, text, chips }) {
  return (
    <article className={styles.card} data-step={index}>
      <p className={styles.kicker}>
        <span className={styles.kickerNum}>{String(index + 1).padStart(2, "0")}</span>
        <span className={styles.kickerLine} aria-hidden="true" />
        <span>
          {stepLabel} {index + 1}/{total}
        </span>
      </p>
      <h2 className={styles.cardTitle}>{title}</h2>
      <p className={styles.cardText}>{text}</p>
      <ul className={styles.chips}>
        {chips.map((c) => (
          <li key={c} className={styles.chip}>
            <span className={styles.chipDot} aria-hidden="true" />
            <span className={styles.label}>{c}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
