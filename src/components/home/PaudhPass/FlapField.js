import { PASS_TIMING as T } from "./timing";
import styles from "./Ticket.module.css";

// Railway departure board jaisa split-flap field.
// roll = [decoy, decoy, decoy, asli] — scroll pe palatte hue aakhri pe rukta hai (PassStage chalata hai).
// Screen reader ko sirf asli value.
export default function FlapField({ index, label, roll }) {
  const a = T.fieldsStart + index * T.fieldGap;
  const value = roll[roll.length - 1];
  return (
    <div className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <span className={styles.flap} data-flap={`${a},${a + T.fieldDur}`} data-count={roll.length}>
        <span className="sr-only">{value}</span>
        <span className={styles.roll} data-roll="" aria-hidden="true">
          {roll.map((v, i) => (
            <span key={i} className={styles.flapItem}>
              <span className={styles.flapText}>{v}</span>
            </span>
          ))}
        </span>
      </span>
    </div>
  );
}
