import JsonLd from "@/components/JsonLd/JsonLd";
import { breadcrumbJsonLd, HOME_CRUMB } from "@/lib/jsonld";
import { NAV_ITEMS } from "@/content/nav";
import { tr } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { GROW } from "@/content/grow";
import GrowShowcase from "@/components/grow/GrowShowcase/GrowShowcase";
import Credit from "@/components/grow/GrowShowcase/Credit";
import ShowcaseAfter from "@/components/grow/GrowShowcase/ShowcaseAfter";
import HelpCta from "@/components/plants/HelpCta/HelpCta";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/how-we-grow", { ...GROW.meta, image: "/images/gallery/g02-mist.webp" });
}

// "हम पौधे कैसे उगाते हैं" — Klimt Wine jaisa 3D gamla showcase → order ki salah → model credit
export default async function Page({ params }) {
  const { lang } = await params;
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd(lang, [
          { name: tr(HOME_CRUMB, lang), path: "/" },
          { name: tr(NAV_ITEMS.find((n) => n.href === "/how-we-grow").label, lang), path: "/how-we-grow" },
        ])}
      />
      <GrowShowcase lang={lang} t={GROW} />
      <ShowcaseAfter>
        <HelpCta lang={lang} t={GROW.help} />
        <Credit text={tr(GROW.credit, lang)} href={GROW.credit.href} license={GROW.credit.license} />
      </ShowcaseAfter>
    </main>
  );
}
