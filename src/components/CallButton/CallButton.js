import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import { NAV_TEXT } from "@/content/nav";
import PhoneIcon from "./PhoneIcon";
import styles from "./CallButton.module.css";

// Tap karte hi call — icon + number.
// variant: "pill" (navbar) | "block" (mobile menu, full width) | "compact" (icon + label, cards mein)
export default function CallButton({ lang, variant = "pill", label, onClick }) {
  const { phoneHref, phoneDisplay, phone } = site.contact;
  return (
    <a
      href={phoneHref}
      className={`${styles.call} ${styles[variant]}`}
      aria-label={`${tr(NAV_TEXT.callAria, lang)}: ${phone}`}
      onClick={onClick}
    >
      <span className={styles.iconWrap}>
        <PhoneIcon className={styles.icon} />
      </span>
      {label ? <span className={styles.label}>{label}</span> : null}
      {variant === "compact" ? null : (
        <span className={styles.number}>{variant === "block" ? phone : phoneDisplay}</span>
      )}
    </a>
  );
}
