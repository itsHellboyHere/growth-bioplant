import { tr } from "@/i18n/config";
import { HOME } from "@/content/home";
import PassStage from "./PassStage";
import Ticket from "./Ticket";
import StationRail from "./StationRail";
import styles from "./PaudhPass.module.css";

// "पौध पास" — thok order ka boarding pass (train/flight ticket jaisa).
// Scroll pe ticket banti hai: raasta → details → mohar → stub fatta hai → WhatsApp/call.
// Saara markup server pe; scroll ka kaam PassStage (client) karta hai.
export default function PaudhPass({ lang }) {
  const t = HOME.pass;
  return (
    <PassStage>
      <header className={styles.head}>
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.label}>{tr(t.eyebrow, lang)}</span>
        </p>
        <h2 id="pass-title" className={styles.title}>
          {tr(t.lead, lang)} <span className={styles.accent}>{tr(t.accent, lang)}</span>
        </h2>
      </header>

      <Ticket lang={lang} t={t} />

      <StationRail lang={lang} stations={t.stations} />
    </PassStage>
  );
}
