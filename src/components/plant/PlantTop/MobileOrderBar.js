import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import PhoneIcon from "@/components/CallButton/PhoneIcon";
import styles from "./PlantTop.module.css";

// Phone pe neeche chipki patti — hamesha "रेट पूछें" aur call paas
export default function MobileOrderBar({ name, label, wa, phoneHref, callLabel }) {
  return (
    <div className={styles.bar}>
      <span className={styles.barName}>{name}</span>
      <a className={styles.barCall} href={phoneHref} aria-label={callLabel}>
        <PhoneIcon className={styles.btnIcon} />
      </a>
      <a className={styles.barWa} href={wa} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon className={styles.btnIcon} />
        <span className={styles.label}>{label}</span>
      </a>
    </div>
  );
}
