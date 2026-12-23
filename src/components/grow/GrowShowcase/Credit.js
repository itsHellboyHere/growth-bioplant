import styles from "./GrowShowcase.module.css";

// CC BY 4.0 — 3D model ke lekhak ka naam (license ki shart)
export default function Credit({ text, href, license }) {
  return (
    <p className={styles.credit}>
      {text}{" "}
      <a href={href} target="_blank" rel="noopener noreferrer">
        Sketchfab
      </a>{" "}
      ·{" "}
      <a href={license} target="_blank" rel="noopener noreferrer license">
        CC BY 4.0
      </a>
    </p>
  );
}
