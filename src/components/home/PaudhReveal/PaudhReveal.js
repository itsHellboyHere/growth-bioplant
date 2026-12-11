import { tr } from "@/i18n/config";
import { HOME } from "@/content/home";
import PaudhStage from "./PaudhStage";
import PaudhEnd from "./PaudhEnd";

// "पौध" — drone video → bada shabd → aakhri screen (headline + numbers + chalti patti)
// Text yahan (server) se; scroll ka saara kaam PaudhStage (client) mein
export default function PaudhReveal({ lang }) {
  const t = HOME.paudh;
  return (
    <PaudhStage
      lang={lang}
      video={t.video}
      word={tr(t.word, lang)}
      caption={tr(t.caption, lang)}
      sub={tr(t.sub, lang)}
      alt={tr(t.alt, lang)}
    >
      <PaudhEnd lang={lang} />
    </PaudhStage>
  );
}
