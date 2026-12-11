import { tr } from "@/i18n/config";
import { HOME } from "@/content/home";
import CallButton from "@/components/CallButton/CallButton";
import PaudhStage from "./PaudhStage";

// "पौध" — Apple jaisa video → shabd → gradient text (SNP ke "बाग़" jaisa andaaz, Growth ka apna)
// Text yahan (server) se, saara scroll ka kaam PaudhStage (client) mein
export default function PaudhReveal({ lang }) {
  const t = HOME.paudh;
  return (
    <PaudhStage
      lang={lang}
      frames={t.frames}
      word={tr(t.word, lang)}
      caption={tr(t.caption, lang)}
      sub={tr(t.sub, lang)}
      plants={tr(t.plants, lang)}
      headline={tr(t.headline, lang)}
      more={tr(t.more, lang)}
      alt={tr(t.alt, lang)}
      cta={<CallButton lang={lang} label={tr(t.call, lang)} />}
    />
  );
}
