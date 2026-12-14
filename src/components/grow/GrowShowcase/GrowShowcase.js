import { tr } from "@/i18n/config";
import ShowcaseStage from "./ShowcaseStage";
import HeroLayer from "./HeroLayer";
import RevealLayer from "./RevealLayer";
import ChapterLayer from "./ChapterLayer";
import ChapterPill from "./ChapterPill";
import { HERO, REVEAL, CHAPTERS, chapterLayer } from "./timing";
import styles from "./GrowShowcase.module.css";

// Klimt Wine jaisa poora showcase: hero → kahani (shabd gehre) → 4 chapter, beech mein 3D gamla
// Text yahan (server) se; 3D aur scroll ShowcaseStage (client) mein
export default function GrowShowcase({ lang, t }) {
  const t_ = (v) => tr(v, lang);
  return (
    <ShowcaseStage
      model={t.model}
      chapterBgs={t.chapters.map((c) => c.bg)}
      chapterRanges={CHAPTERS}
      fallback={t.fallback}
      fallbackAlt={t_(t.alt)}
      label={t_(t.meta.title)}
      loading={t_(t.loading)}
    >
      <p className={styles.srOnly}>{t_(t.alt)}</p>

      <HeroLayer range={HERO} lead={t_(t.hero.lead)} accent={t_(t.hero.accent)} text={t_(t.hero.text)} hint={t_(t.hero.hint)} />

      <RevealLayer range={REVEAL} eyebrow={t_(t.reveal.eyebrow)} text={t_(t.reveal.text)} />

      {t.chapters.map((c, i) => (
        <ChapterLayer
          key={c.id}
          range={chapterLayer(CHAPTERS[i], i === t.chapters.length - 1)}
          num={String(i + 1).padStart(2, "0")}
          name={t_(c.name)}
          lead={t_(c.lead)}
          title={t_(c.title)}
          text={t_(c.text)}
          chips={c.chips.map(t_)}
        />
      ))}

      <ChapterPill intro={t_(t.hero.pill)} names={t.chapters.map((c) => t_(c.name))} />
    </ShowcaseStage>
  );
}
