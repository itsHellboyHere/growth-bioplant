import styles from "./Ticket.module.css";

// FROM → TO ka arc. Halki dotted line + scroll se khinchti line + udta paudha (JS path pe chalata hai)
export const ARC_PATH = "M8 62 C 70 6, 170 6, 232 62";

export default function RouteArc() {
  return (
    <div className={styles.arc} aria-hidden="true">
      <svg viewBox="0 0 240 70" className={styles.arcSvg}>
        <path d={ARC_PATH} className={styles.arcBase} />
        <path d={ARC_PATH} className={styles.arcLine} data-route="" />
        <circle cx="8" cy="62" r="4" className={styles.arcDot} />
        <circle cx="232" cy="62" r="4" className={styles.arcDotEnd} data-route-end="" />
      </svg>
      <span className={styles.plane} data-plane="">
        {/* Chhota paudha — flight ki jagah */}
        <svg viewBox="0 0 24 24">
          <path d="M12 21v-8" />
          <path d="M12 13c0-4 3-7 7-7 0 4-3 7-7 7Z" />
          <path d="M12 15c0-3.3-2.5-6-6-6 0 3.3 2.5 6 6 6Z" />
        </svg>
      </span>
    </div>
  );
}
