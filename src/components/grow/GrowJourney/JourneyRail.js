import styles from "./GrowJourney.module.css";

// Progress ki patti — 4 chapter ke naam, scroll ke saath bharti hai (--p)
export default function JourneyRail({ items }) {
  return (
    <ol className={styles.rail} aria-hidden="true">
      <span className={styles.railTrack}>
        <span className={styles.railFill} />
      </span>
      {items.map((name, i) => (
        <li key={name} className={styles.railItem} data-step={i}>
          <span className={styles.railDot} />
          <span className={styles.railName}>{name}</span>
        </li>
      ))}
    </ol>
  );
}
