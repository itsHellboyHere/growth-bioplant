import Icon from "@/components/plants/Icon";
import styles from "./PlantSections.module.css";

// "क्यों चुनें" — 3 card, sahi ke nishaan ke saath
export default function PlantWhy({ title, items }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.h2}>{title}</h2>
      <ul className={styles.why}>
        {items.map((w) => (
          <li key={w} className={styles.whyCard}>
            <span className={styles.whyIcon}>
              <Icon name="check" />
            </span>
            <p>{w}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
