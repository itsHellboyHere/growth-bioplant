import JsonLd from "@/components/JsonLd/JsonLd";
import { breadcrumbJsonLd, HOME_CRUMB } from "@/lib/jsonld";
import { NAV_ITEMS } from "@/content/nav";
import { tr, localize } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { PLANTS_PAGE as P, PLANTS } from "@/content/plants";
import { localizePlant, waHref } from "@/lib/plants";
import PlantsBanner from "@/components/plants/PlantsBanner/PlantsBanner";
import PlantBrowser from "@/components/plants/PlantBrowser/PlantBrowser";
import SoilPicker from "@/components/plants/SoilPicker/SoilPicker";
import HelpCta from "@/components/plants/HelpCta/HelpCta";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/plants", { ...P.meta, image: "/images/plants/eucalyptus.webp" });
}

// Plants listing — banner → "आप क्या चाहते हैं?" + suchi → "कौन-सा यूकेलिप्टस?" → salah
export default async function Page({ params }) {
  const { lang } = await params;
  const t = (v) => tr(v, lang);
  const askPrefix = t({
    hi: "नमस्ते Growth Bioplant, मुझे इस पौधे का रेट चाहिए:",
    en: "Hello Growth Bioplant, I'd like the rate for:",
  });

  const plants = PLANTS.map((p) => {
    const lp = localizePlant(p, lang);
    return { ...lp, href: localize(lang, `/plants/${p.slug}`), waHref: waHref(`${askPrefix} ${lp.name}`) };
  });

  const tabs = P.tabs.map((tab) => ({
    id: tab.id,
    label: t(tab.label),
    count: tab.id === "all" ? plants.length : plants.filter((p) => p.cat === tab.id).length,
  }));

  const labels = {
    search: t(P.search),
    empty: t(P.empty),
    view: t(P.view),
    ask: t(P.ask),
    factLabels: Object.fromEntries(Object.entries(P.factLabels).map(([k, v]) => [k, t(v)])),
  };

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd(lang, [
          { name: tr(HOME_CRUMB, lang), path: "/" },
          { name: tr(NAV_ITEMS.find((n) => n.href === "/plants").label, lang), path: "/plants" },
        ])}
      />
      <PlantsBanner lang={lang} t={P} />
      <PlantBrowser
        goalsTitle={t(P.goalsTitle)}
        goals={P.goals.map((g) => ({ cat: g.cat, icon: g.icon, title: t(g.title), time: t(g.time), plant: t(g.plant) }))}
        tabs={tabs}
        plants={plants}
        labels={labels}
      />
      <SoilPicker lang={lang} t={P} />
      <HelpCta lang={lang} t={P.help} />
    </main>
  );
}
