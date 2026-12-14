import styles from "./OrderDesk.module.css";

// Chips — multiple=true: kai chun sakte (checkbox), warna ek (radio)
export default function ChipGroup({ legend, hint, name, options, value, multiple, onChange, error, errorId }) {
  const isOn = (id) => (multiple ? value.includes(id) : value === id);
  const toggle = (id) => {
    if (multiple) onChange(isOn(id) ? value.filter((v) => v !== id) : [...value, id]);
    else onChange(id);
  };
  return (
    <fieldset className={styles.group} aria-describedby={error ? errorId : undefined}>
      <legend className={styles.legend}>
        {legend}
        {hint && <span className={styles.hint}>{hint}</span>}
      </legend>
      <div className={styles.chips}>
        {options.map((o) => (
          <label key={o.id} className={styles.chip} data-on={isOn(o.id)}>
            <input
              className={styles.chipInput}
              type={multiple ? "checkbox" : "radio"}
              name={name}
              value={o.id}
              checked={isOn(o.id)}
              onChange={() => toggle(o.id)}
            />
            <span className={styles.chipTick} aria-hidden="true" />
            <span className={styles.label}>{o.label}</span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
