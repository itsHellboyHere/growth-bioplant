import { tr } from "@/i18n/config";
import styles from "./PaudhPass.module.css";

// Train ke station jaisi patti — scroll ke saath bharti hai, pahunche station roshan
export default function StationRail({ lang, stations }) {
  return (
    <div className={styles.rail}>
      <span className={styles.railTrack} aria-hidden="true">
        <span className={styles.railFill} data-rail="" />
      </span>
      <ol className={styles.stations}>
      {stations.map((s, i) => (
        <li key={i} className={styles.station} data-station={i}>
          <span className={styles.stationPhoto}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.image} alt="" loading="lazy" decoding="async" />
            <span className={styles.stationNum}>{i + 1}</span>
          </span>
          <span className={styles.stationText}>
            <span className={styles.stationTitle}>{tr(s.title, lang)}</span>
            <span className={styles.stationLine}>{tr(s.line, lang)}</span>
          </span>
        </li>
      ))}
      </ol>
    </div>
  );
}
