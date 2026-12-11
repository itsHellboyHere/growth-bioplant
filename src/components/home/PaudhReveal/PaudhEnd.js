import { tr } from "@/i18n/config";
import { HOME } from "@/content/home";
import CallButton from "@/components/CallButton/CallButton";
import PaudhStats from "./PaudhStats";
import VarietyMarquee from "./VarietyMarquee";
import styles from "./PaudhEnd.module.css";

// Aakhri screen: baayein headline + call, daayein ginte hue numbers, neeche chalti patti.
// data-in="a,b" = scroll ke kis hisse mein aaye (PaudhStage padhta hai)
export default function PaudhEnd({ lang }) {
  const t = HOME.paudh.end;
  const call = HOME.paudh.call;
  return (
    <div className={styles.end}>
      <div className={styles.copy}>
        <p className={styles.eyebrow} data-in="0.7,0.77">
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.label}>{tr(t.eyebrow, lang)}</span>
        </p>
        <h2 id="paudh-title" className={styles.title} data-in="0.72,0.8">
          {tr(t.lead, lang)} <span className={styles.accent}>{tr(t.accent, lang)}</span>
        </h2>
        <p className={styles.line} data-in="0.76,0.83">
          {tr(t.line, lang)}
        </p>
        <div className={styles.cta} data-in="0.8,0.87" data-interactive="">
          {/* Chhote phone pe number ke bina (warna button screen se bahar) */}
          <span className={styles.ctaFull}>
            <CallButton lang={lang} label={tr(call, lang)} />
          </span>
          <span className={styles.ctaShort}>
            <CallButton lang={lang} variant="compact" label={tr(call, lang)} />
          </span>
        </div>
      </div>

      <PaudhStats lang={lang} stats={t.stats} />

      <VarietyMarquee lang={lang} items={t.varieties} />
    </div>
  );
}
