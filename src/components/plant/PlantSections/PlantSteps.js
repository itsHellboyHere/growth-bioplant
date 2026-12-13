import styles from "./PlantSections.module.css";

// "कैसे लगाएँ" — 4 seedhe kadam
export default function PlantSteps({ title, steps }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.h2}>{title}</h2>
      <ol className={styles.steps}>
        {steps.map((s, i) => (
          <li key={s} className={styles.step}>
            <span className={styles.stepNum}>{i + 1}</span>
            <p>{s}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
