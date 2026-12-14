import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import PhoneIcon from "@/components/CallButton/PhoneIcon";
import RouteDraw from "./RouteDraw";
import styles from "./RouteMap.module.css";

// "नर्सरी कहाँ है" — Google Maps embed nahi; apni banayi raaste ki drawing (scroll pe line banti hai)
// ज़िला बिजनौर → तहसील चांदपुर → गाँव सैदपुर (samjhane ke liye, paimane pe nahi)
const STOPS = [
  { x: 14, y: 24 },
  { x: 50, y: 60 },
  { x: 84, y: 34 },
];

export default function RouteMap({ lang, t }) {
  const L = (v) => tr(v, lang);
  return (
    <section className={styles.wrap} aria-labelledby="route-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{L(t.eyebrow)}</p>
        <h2 id="route-title" className={styles.title}>
          {L(t.title)}
        </h2>
        <p className={styles.text}>{L(t.text)}</p>
        <address className={styles.address}>{L(site.contact.address)}</address>
        <a className={styles.call} href={site.contact.phoneHref}>
          <PhoneIcon className={styles.icon} />
          <span className={styles.label}>
            {L(t.call)} · {site.contact.phoneDisplay}
          </span>
        </a>
      </div>

      <RouteDraw>
        <svg className={styles.svg} viewBox="0 0 600 380" aria-hidden="true">
          {/* Khet ki dhaariyan */}
          <defs>
            <pattern id="rows" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
              <line x1="0" y1="0" x2="0" y2="14" stroke="rgba(71,150,10,0.16)" strokeWidth="5" />
            </pattern>
          </defs>
          <path d="M0 250 Q150 210 260 270 T600 230 V380 H0Z" fill="url(#rows)" />
          <path d="M360 0 Q330 90 380 160 T360 380" className={styles.river} />
          {/* Sadak (halki) + banti hui line (gehri) */}
          <path d="M84 91 C150 120 220 250 300 228 S450 150 504 129" className={styles.roadBase} />
          <path d="M84 91 C150 120 220 250 300 228 S450 150 504 129" className={styles.road} pathLength="1" />
        </svg>
        {STOPS.map((s, i) => (
          <span
            key={i}
            className={styles.stop}
            data-last={i === STOPS.length - 1}
            style={{ left: `${s.x}%`, top: `${s.y}%`, "--d": `${0.35 + i * 0.75}s` }}
          >
            <span className={styles.dot} />
            <span className={styles.stopLabel}>
              <span className={styles.label}>{L(t.stops[i])}</span>
            </span>
            {i === STOPS.length - 1 && (
              <span className={styles.pin}>
                <span className={styles.label}>{L(t.pin)}</span>
              </span>
            )}
          </span>
        ))}
        <span className={styles.note}>{L(t.note)}</span>
      </RouteDraw>
    </section>
  );
}
