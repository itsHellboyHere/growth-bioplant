import { tr } from "@/i18n/config";
import { HOME } from "@/content/home";
import CallButton from "@/components/CallButton/CallButton";
import FrameScroller from "./FrameScroller";
import styles from "./OrchardScroll.module.css";

// "हाथ से बाग़ तक" — SNP GrowthScroll jaisa full-cover video scroll.
// Screen chipki rehti hai, scroll = video ka samay, text 3 kadam mein badalta hai.
// Text yahan (server), frames + scroll FrameScroller (client) mein.
export default function OrchardScroll({ lang }) {
  const t = HOME.orchard;
  const last = t.beats.length - 1;

  return (
    <FrameScroller frames={t.frames} alt={tr(t.alt, lang)} steps={t.beats.length} styles={styles}>
      <p className={styles.eyebrow}>
        <span className={styles.dot} aria-hidden="true" />
        <span className={styles.label}>{tr(t.eyebrow, lang)}</span>
      </p>

      <h2 id="orchard-title" className="sr-only">
        {tr(t.eyebrow, lang)}
      </h2>

      <div className={styles.steps}>
        {t.beats.map((beat, i) => (
          <div key={i} className={styles.step} data-i={i}>
            <p className={styles.title}>
              {tr(beat.lead, lang)} <span className={styles.accent}>{tr(beat.accent, lang)}</span>
            </p>
            {beat.text ? <p className={styles.line}>{tr(beat.text, lang)}</p> : null}
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <div className={styles.bar} aria-hidden="true">
          <span className={styles.fill} data-fill="" />
        </div>
        <div className={styles.cta} data-i={last}>
          {/* Chhote phone pe number ke bina (warna button screen se bahar) */}
          <span className={styles.ctaFull}>
            <CallButton lang={lang} label={tr(t.call, lang)} />
          </span>
          <span className={styles.ctaShort}>
            <CallButton lang={lang} variant="compact" label={tr(t.call, lang)} />
          </span>
        </div>
      </div>
    </FrameScroller>
  );
}
