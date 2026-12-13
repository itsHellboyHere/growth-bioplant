import styles from "./PlantSkeleton.module.css";

// Paudhe ka page aane tak — asli layout jaisa dhaancha (photo, naam, tathya, order box)
export default function PlantSkeleton() {
  return (
    <main className={styles.wrap} aria-busy="true">
      <span className={`${styles.block} ${styles.crumb}`} />
      <div className={styles.grid}>
        <span className={`${styles.block} ${styles.photo}`} />
        <div className={styles.info}>
          <span className={`${styles.block} ${styles.small}`} />
          <span className={`${styles.block} ${styles.title}`} />
          <span className={`${styles.block} ${styles.line}`} />
          <div className={styles.facts}>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`${styles.block} ${styles.fact}`} />
            ))}
          </div>
          <span className={`${styles.block} ${styles.order}`} />
        </div>
      </div>
    </main>
  );
}
