import { tr } from "@/i18n/config";
import styles from "./FarmerVoices.module.css";

// Ek kisaan ka card. sample: true → "नमूना" pill dikhti hai (asli review aane tak).
const initials = (name) =>
  name
    .replace(/[[\]]/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => [...w][0])
    .join("");

export default function VoiceCard({ index, lang, item, sampleLabel, plantedLabel }) {
  const name = tr(item.name, lang);
  return (
    <li className={styles.card} data-card={index} data-tone={index % 4}>
      <div className={styles.cardTop}>
        <span className={styles.variety}>
          <span className={styles.label}>{tr(item.variety, lang)}</span>
        </span>
        {item.sample ? (
          <span className={styles.sample}>
            <span className={styles.label}>{sampleLabel}</span>
          </span>
        ) : null}
      </div>

      <span className={styles.quoteMark} aria-hidden="true">
        “
      </span>
      <blockquote className={styles.quote}>{tr(item.quote, lang)}</blockquote>

      <div className={styles.cardFoot}>
        <span className={styles.person}>
          <span className={styles.avatar} aria-hidden="true">
            {item.sample ? "?" : initials(name)}
          </span>
          <span className={styles.who}>
            <span className={styles.name}>{name}</span>
            <span className={styles.place}>{tr(item.place, lang)}</span>
          </span>
        </span>
        <span className={styles.planted}>
          <span className={styles.plantedNum}>{item.planted}</span>
          <span className={styles.plantedLabel}>{plantedLabel}</span>
        </span>
      </div>
    </li>
  );
}
