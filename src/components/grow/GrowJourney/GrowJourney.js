import { tr } from "@/i18n/config";
import JourneyStage from "./JourneyStage";
import StageCard from "./StageCard";
import JourneyRail from "./JourneyRail";
import styles from "./GrowJourney.module.css";

// Beech ka hissa: screen chipak jaati hai, scroll pe Blender wala paudha ugta hai
// aur side mein 4 chapter badalte hain (कलम → जड़ें → बढ़वार → तैयार)
// Text yahan (server) se; frames aur scroll ka kaam JourneyStage (client) mein
export default function GrowJourney({ lang, t }) {
  const stages = t.stages.map((s) => ({ from: s.frames[0], to: s.frames[1], bg: s.bg }));
  const total = t.stages.length;
  return (
    <JourneyStage
      stages={stages}
      frames={t.frames}
      alt={tr(t.alt, lang)}
      loading={tr(t.loading, lang)}
      label={tr(t.intro.accent, lang)}
    >
      {/* Paudhe ke peeche bada halka number (01…04) */}
      <div className={styles.bigNums} aria-hidden="true">
        {t.stages.map((s, i) => (
          <span key={s.id} className={styles.bigNum} data-step={i}>
            {String(i + 1).padStart(2, "0")}
          </span>
        ))}
      </div>

      <div className={styles.copy}>
        {t.stages.map((s, i) => (
          <StageCard
            key={s.id}
            index={i}
            total={total}
            stepLabel={tr(t.stageLabel, lang)}
            title={tr(s.title, lang)}
            text={tr(s.text, lang)}
            chips={s.chips.map((c) => tr(c, lang))}
          />
        ))}
      </div>

      <JourneyRail items={t.stages.map((s) => tr(s.title, lang))} />
    </JourneyStage>
  );
}
