import styles from "./Catalog.module.css";

// Yूकेलिप्टस card/sheet mein clone chunne ke chips
export default function CloneChips({ variants, cloneCodes, value, onChange, label }) {
  return (
    <div className={styles.cloneChips} role="radiogroup" aria-label={label}>
      {variants.map((v) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          className={styles.cloneChip}
          onClick={(e) => {
            e.stopPropagation();
            onChange(v);
          }}
        >
          {cloneCodes[v]}
        </button>
      ))}
    </div>
  );
}
