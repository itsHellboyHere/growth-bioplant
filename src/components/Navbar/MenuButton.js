import styles from "./MenuButton.module.css";

// Do lines → X morph (sirf mobile pe dikhta hai)
export default function MenuButton({ open, onToggle, label }) {
  return (
    <button
      type="button"
      className={styles.button}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={label}
      data-open={open || undefined}
      onClick={onToggle}
    >
      <span className={styles.line} />
      <span className={styles.line} />
    </button>
  );
}
