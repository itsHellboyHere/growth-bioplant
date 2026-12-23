import { tr } from "@/i18n/config";
import styles from "./GalleryIntro.module.css";

// Gallery ka upar wala hissa: heading + chhota text + teeno files par seedhe jaane ke chips
export default function GalleryIntro({ lang, t, files }) {
  const L = (v) => tr(v, lang);
  return (
    <header className={styles.intro}>
      <p className={styles.eyebrow}>
        <span className={styles.dot} aria-hidden="true" />
        <span className={styles.label}>{L(t.eyebrow)}</span>
      </p>
      <h1 className={styles.title}>
        <span className={styles.lead}>{L(t.lead)}</span>{" "}
        <span className={styles.accent}>{L(t.accent)}</span>
      </h1>
      <p className={styles.text}>{L(t.text)}</p>
      <nav className={styles.jump} aria-label={L(t.jump)}>
        {files.map((f) => (
          <a key={f.id} className={styles.chip} href={"#file-" + f.id}>
            <span className={styles.no}>{f.no}</span>
            <span className={styles.label}>{L(f.title)}</span>
          </a>
        ))}
      </nav>
    </header>
  );
}
