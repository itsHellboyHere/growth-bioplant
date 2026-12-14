import Icon from "@/components/plants/Icon";
import styles from "./ContactSplit.module.css";

// Photo ke upar 3 glass card — कॉल · WhatsApp · नर्सरी का पता (Contact Block 21 jaisa)
export default function GlassCards({ cards }) {
  return (
    <ul className={styles.glassList}>
      {cards.map((c) => {
        const body = (
          <>
            <span className={styles.glassIcon}>
              <Icon name={c.icon} />
            </span>
            <span className={styles.glassText}>
              <span className={styles.glassTitle}>{c.title}</span>
              <span className={styles.glassValue}>{c.value}</span>
              {c.sub && <span className={styles.glassSub}>{c.sub}</span>}
            </span>
          </>
        );
        return (
          <li key={c.icon}>
            {c.href ? (
              <a
                className={`${styles.glass} ${styles.glassLink}`}
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {body}
              </a>
            ) : (
              <div className={styles.glass}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
