import styles from "./PlantSections.module.css";

// Sawaal-jawab — <details> se (bina JS ke khulta-band hota hai)
export default function PlantFaq({ title, items }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.h2}>{title}</h2>
      <div className={styles.faq}>
        {items.map((f, i) => (
          <details key={f.q} className={styles.qa} open={i === 0}>
            <summary>
              <span>{f.q}</span>
              <span className={styles.plus} aria-hidden="true" />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
