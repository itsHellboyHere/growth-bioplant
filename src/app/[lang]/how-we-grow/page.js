import { tr } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { GROW } from "@/content/grow";
import GrowShowcase from "@/components/grow/GrowShowcase/GrowShowcase";
import Credit from "@/components/grow/GrowShowcase/Credit";
import ShowcaseAfter from "@/components/grow/GrowShowcase/ShowcaseAfter";
import HelpCta from "@/components/plants/HelpCta/HelpCta";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/how-we-grow", GROW.meta);
}

// "हम पौधे कैसे उगाते हैं" — Klimt Wine jaisa 3D gamla showcase → order ki salah → model credit
export default async function Page({ params }) {
  const { lang } = await params;
  return (
    <main>
      <GrowShowcase lang={lang} t={GROW} />
      <ShowcaseAfter>
        <HelpCta lang={lang} t={GROW.help} />
        <Credit text={tr(GROW.credit, lang)} href={GROW.credit.href} license={GROW.credit.license} />
      </ShowcaseAfter>
    </main>
  );
}
