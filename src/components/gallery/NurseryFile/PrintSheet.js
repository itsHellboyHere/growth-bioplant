import styles from "./NurseryFile.module.css";

// File se nikalne wali ek photo — upar photo, neeche haath se likha jaisa caption
export default function PrintSheet({ sheet, width, height, open, sheetRef, onClick }) {
  return (
    <div
      ref={sheetRef}
      className={styles.sheet}
      style={{ width, height }}
      role="group"
      aria-label={(sheet.code ? sheet.code + ": " : "") + sheet.title}
      aria-hidden={!open}
      onClick={onClick}
    >
      <div className={styles.sheetIn}>
        <div className={styles.photo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sheet.image} alt={sheet.alt || sheet.title} width={600} height={800} decoding="async" loading="lazy" draggable={false} />
        </div>
        <div className={styles.cap}>
          <span className={styles.name}>{sheet.title}</span>
          {sheet.code ? <span className={styles.code}>{sheet.code}</span> : <span />}
          {sheet.detail ? <span className={styles.det}>{sheet.detail}</span> : null}
        </div>
      </div>
    </div>
  );
}
