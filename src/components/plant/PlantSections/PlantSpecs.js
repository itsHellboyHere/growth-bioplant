import styles from "./PlantSections.module.css";

// "पूरी जानकारी" — saaf table + tippani (aur shodh-srot, agar hai)
export default function PlantSpecs({ title, rows, note, sources }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.h2}>{title}</h2>
      <dl className={styles.specs}>
        {rows.map(([label, value]) => (
          <div key={label} className={styles.specRow}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.note}>{note}</p>
      {sources ? <p className={styles.note}>{sources}</p> : null}
    </section>
  );
}
