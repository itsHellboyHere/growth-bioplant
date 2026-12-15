import PlantTag from "./PlantTag";
import styles from "./NurseryFile.module.css";

// Khaki file cover ka chhapa hua chehra: "फ़ाइल सं." line, chipka hua label, rubber stamp, sutli wala tag
export default function CoverFace({ faceRef, no, noLabel, title, subtitle, line, footer, stamp, stampSub, tag, tagH }) {
  return (
    <div ref={faceRef} className={styles.face}>
      <span className={styles.frame} aria-hidden="true" />
      <p className={styles.fileNo}>
        <span>{noLabel}</span>
        <b>{no}</b>
      </p>

      <div className={styles.labelBox}>
        <h2 className={styles.title}>{title}</h2>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        {line ? <p className={styles.line}>{line}</p> : null}
      </div>

      <div className={styles.foot}>
        {footer ? <p className={styles.footer}>{footer}</p> : <span />}
        <span className={styles.stamp} aria-hidden="true">
          <span className={styles.stampMain}>{stamp}</span>
          <span className={styles.stampSub}>{stampSub}</span>
        </span>
      </div>

      <PlantTag className={styles.tag} height={tagH} label={tag} style={{ top: -tagH * 0.1 }} />
    </div>
  );
}
