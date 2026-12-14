import styles from "./OrderDesk.module.css";

// Baayein: "ऑर्डर पर्ची" — form bharte hi yahan bharti jaati hai (home ke Paudh Pass jaisi)
export default function SlipPreview({ s, values }) {
  const rows = [
    ["plant", values.plants],
    ["qty", values.qty],
    ["place", values.place],
    ["name", values.name],
    ["phone", values.phone],
  ];
  return (
    <div className={styles.slipStage} aria-hidden="true">
      <div className={styles.slip}>
        <div className={styles.slipHead}>
          <span className={styles.slipBrand}>{s.brand}</span>
          <span className={styles.slipLogo}>GB</span>
        </div>

        <div className={styles.slipRoute}>
          <span className={styles.slipCity}>{s.from}</span>
          <span className={styles.slipLine}>
            <span className={styles.slipSprout} />
          </span>
          <span className={styles.slipCity}>{s.to}</span>
        </div>

        <dl className={styles.slipRows}>
          {rows.map(([k, v]) => (
            <div key={k} className={styles.slipRow} data-filled={Boolean(v)}>
              <dt>{s.rows[k]}</dt>
              <dd key={v || "empty"}>{v || s.empty}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.slipTear} />

        <div className={styles.slipFoot}>
          <span className={styles.barcode} />
          <span className={styles.stamp}>{s.stamp}</span>
        </div>
        <p className={styles.slipFootText}>{s.foot}</p>
      </div>
    </div>
  );
}
