import { pageMetadata } from "@/i18n/seo";
import { GROW } from "@/content/grow";
import GrowIntro from "@/components/grow/GrowIntro/GrowIntro";
import GrowJourney from "@/components/grow/GrowJourney/GrowJourney";
import HelpCta from "@/components/plants/HelpCta/HelpCta";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/how-we-grow", GROW.meta);
}

// "हम पौधे कैसे उगाते हैं" — parichay → scroll pe ugta 3D paudha (4 chapter) → order ki salah
export default async function Page({ params }) {
  const { lang } = await params;
  return (
    <main>
      <GrowIntro lang={lang} t={GROW.intro} crumbs={GROW.crumbs} />
      <GrowJourney lang={lang} t={GROW} />
      <HelpCta lang={lang} t={GROW.help} />
    </main>
  );
}
