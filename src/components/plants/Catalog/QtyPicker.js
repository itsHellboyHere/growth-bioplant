import styles from "./Catalog.module.css";

// Kitne paudhe — jhatpat chips (100 · 500 · 1,000 · 5,000) + − / + stepper
const PRESETS = [100, 500, 1000, 5000];
const fmt = (n) => Number(n).toLocaleString("en-IN");
const stepOf = (q) => (q >= 1000 ? 500 : q >= 100 ? 100 : 10);

export default function QtyPicker({ value, onChange, label, unit }) {
  return (
    <div className={styles.qty}>
      <span className={styles.qtyLabel}>{label}</span>
      <div className={styles.qtyRow}>
        <div className={styles.stepper}>
          <button type="button" className={styles.step} onClick={() => onChange(Math.max(10, value - stepOf(value - 1)))} aria-label="−">
            −
          </button>
          <span className={styles.qtyValue}>
            {fmt(value)} <small>{unit}</small>
          </span>
          <button type="button" className={styles.step} onClick={() => onChange(value + stepOf(value))} aria-label="+">
            +
          </button>
        </div>
        <div className={styles.presets}>
          {PRESETS.map((p) => (
            <button key={p} type="button" className={styles.preset} aria-pressed={value === p} onClick={() => onChange(p)}>
              {fmt(p)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
