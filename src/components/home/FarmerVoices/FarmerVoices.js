import { tr } from "@/i18n/config";
import { HOME } from "@/content/home";
import VoiceDeck from "./VoiceDeck";
import VoiceCard from "./VoiceCard";
import styles from "./FarmerVoices.module.css";

// "किसानों की बात" — baayein heading + ginti, daayein cards ki gaddi.
// Scroll pe upar wala card ud jaata hai, agla saamne aata hai (VoiceDeck chalata hai).
export default function FarmerVoices({ lang }) {
  const t = HOME.voices;
  const total = t.items.length;
  return (
    <VoiceDeck count={total}>
      <header className={styles.head}>
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.label}>{tr(t.eyebrow, lang)}</span>
        </p>
        <h2 id="voices-title" className={styles.title}>
          {tr(t.lead, lang)} <span className={styles.accent}>{tr(t.accent, lang)}</span>
        </h2>

        {/* 01 / 04 + dots — kaunsa card saamne hai */}
        <div className={styles.counter} aria-hidden="true">
          <span className={styles.count}>
            <span data-current="">01</span>
            <span className={styles.countTotal}> / {String(total).padStart(2, "0")}</span>
          </span>
          <span className={styles.dots}>
            {t.items.map((_, i) => (
              <span key={i} className={styles.pip} data-pip={i} />
            ))}
          </span>
        </div>
      </header>

      <ol className={styles.deck}>
        {t.items.map((item, i) => (
          <VoiceCard
            key={i}
            index={i}
            lang={lang}
            item={item}
            sampleLabel={tr(t.sampleLabel, lang)}
            plantedLabel={tr(t.plantedLabel, lang)}
          />
        ))}
      </ol>
    </VoiceDeck>
  );
}
