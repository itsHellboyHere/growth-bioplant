import { tr } from "@/i18n/config";
import { HOME } from "@/content/home";
import CallButton from "@/components/CallButton/CallButton";
import FrameScroller from "./FrameScroller";
import styles from "./OrchardScroll.module.css";

// "हाथ से बाग़ तक" — scroll = samay. Haath mein paudha → camera peeche/upar → poori nursery.
// Frames + scroll logic FrameScroller (client) mein; text yahan server pe.
export default function OrchardScroll({ lang }) {
  const t = HOME.orchard;
  const last = t.beats.length - 1;

  return (
    <FrameScroller
      className={styles.track}
      frames={t.frames}
      alt={tr(t.alt, lang)}
      beatCount={t.beats.length}
    >
      <div className={styles.shade} aria-hidden="true" />

      <p className={styles.eyebrow} data-layer="eyebrow">
        <span className={styles.dot} aria-hidden="true" />
        <span className={styles.label}>{tr(t.eyebrow, lang)}</span>
      </p>

      <div className={styles.beats}>
        {t.beats.map((beat, i) => (
          <div key={i} className={styles.beat} data-beat={i}>
            <h2 className={styles.title}>
              {tr(beat.lead, lang)} <span className={styles.accent}>{tr(beat.accent, lang)}</span>
            </h2>
            {i === last ? (
              <>
                <p className={styles.text}>{tr(beat.text, lang)}</p>
                <div className={styles.actions}>
                  <CallButton lang={lang} label={tr(t.call, lang)} />
                </div>
              </>
            ) : null}
          </div>
        ))}
      </div>

      {/* 3 step ki patti — scroll ke saath bharti hai */}
      <div className={styles.rail} aria-hidden="true">
        <span className={styles.railFill} data-layer="rail" />
        {t.steps.map((step, i) => (
          <span key={i} className={styles.step} data-step={i}>
            <span className={styles.stepDot} />
            <span className={styles.stepLabel}>{tr(step, lang)}</span>
          </span>
        ))}
      </div>
    </FrameScroller>
  );
}
