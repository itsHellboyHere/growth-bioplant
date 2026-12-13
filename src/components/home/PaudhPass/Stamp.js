import styles from "./Ticket.module.css";

// "बुक्ड" mohar — gol, do ring, kinare pe likha, halki ghisi hui syaahi (SVG filter)
export default function Stamp({ text }) {
  return (
    <div className={styles.stamp} data-stamp="" aria-hidden="true">
      <svg viewBox="0 0 160 160">
        <defs>
          <filter id="pass-ink" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.6" />
            <feComposite in="SourceGraphic" operator="in" />
          </filter>
          <path id="pass-ring" d="M80 80 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0" />
        </defs>
        {/* Krem kaagaz — filter se bahar, taaki saaf rahe */}
        <circle cx="80" cy="80" r="76" className={styles.stampPaper} />
        <g filter="url(#pass-ink)">
          <circle cx="80" cy="80" r="74" className={styles.stampRing} strokeWidth="4" />
          <circle cx="80" cy="80" r="44" className={styles.stampRing} strokeWidth="2" />
          <text className={styles.stampRingText}>
            <textPath href="#pass-ring" startOffset="0">
              GROWTH BIOPLANT • BULK ORDER • 2026 •
            </textPath>
          </text>
          <text x="80" y="78" textAnchor="middle" className={styles.stampWord}>
            {text}
          </text>
          <path d="M66 92 l9 9 l19 -19" className={styles.stampTick} />
        </g>
      </svg>
    </div>
  );
}
