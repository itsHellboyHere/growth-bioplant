import styles from "./GrowShowcase.module.css";

// Showcase ke baad ke sections — khatm hote 3D stage ke upar chadh kar aate hain (khaali screen na bache)
export default function ShowcaseAfter({ children }) {
  return <div className={styles.after}>{children}</div>;
}
