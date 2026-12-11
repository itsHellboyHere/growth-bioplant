import styles from "./Backdrop.module.css";

// Static mesh gradient — sand base pe terracotta, butter aur sage ke soft blobs
// + halka paper-grain. Pure CSS: koi JS / WebGL nahi, mobile pe bilkul light.
export default function Backdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.mesh} />
      <div className={styles.grain} />
    </div>
  );
}
