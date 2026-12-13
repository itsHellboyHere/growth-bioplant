import styles from "./Ticket.module.css";

// Pass number se hamesha ek jaisa barcode (random nahi — server/client same)
function bars(value) {
  let seed = 0;
  for (const ch of value) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const out = [];
  let x = 0;
  while (x < 196) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const w = 1 + ((seed >>> 16) % 3);
    const gap = 1 + ((seed >>> 20) % 3);
    out.push([x, w]);
    x += w + gap;
  }
  return out;
}

export default function Barcode({ value }) {
  return (
    <div className={styles.barcode} data-pnr="">
      <svg viewBox="0 0 200 44" preserveAspectRatio="none" aria-hidden="true">
        {bars(value).map(([x, w]) => (
          <rect key={x} x={x} y="0" width={w} height="44" />
        ))}
      </svg>
      <span className={styles.barcodeText}>{value}</span>
    </div>
  );
}
