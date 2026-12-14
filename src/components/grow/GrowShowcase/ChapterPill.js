import styles from "./GrowShowcase.module.css";

// Neeche beech mein safed pill — abhi kaunsa chapter (Klimt ka "Our Wines" pill)
export default function ChapterPill({ intro, names }) {
  return (
    <div className={styles.pill} aria-hidden="true">
      <span className={styles.pillIcon}>
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path d="M12 13c0-4 2.5-7 7-8-.4 4.6-3 7.6-7 8Zm0 0c0-3-2-5.5-5.5-6 .3 3.6 2.3 5.6 5.5 6Z" fill="currentColor" />
          <path d="M6 14h12l-1.6 6.2a1 1 0 0 1-1 .8H8.6a1 1 0 0 1-1-.8L6 14Z" fill="currentColor" opacity=".55" />
        </svg>
      </span>
      <span className={styles.pillLabels}>
        <span className={styles.pillLabel} data-step="-1">
          <span className={styles.label}>{intro}</span>
        </span>
        {names.map((n, i) => (
          <span key={n} className={styles.pillLabel} data-step={i}>
            <span className={styles.label}>
              {String(i + 1).padStart(2, "0")} · {n}
            </span>
          </span>
        ))}
      </span>
    </div>
  );
}
