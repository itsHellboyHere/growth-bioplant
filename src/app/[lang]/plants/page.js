import { tr } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { site } from "@/lib/site";
import { PLANTS_PAGE as P, CLONES, PLANTS } from "@/content/plants";
import PlantsHero from "@/components/plants/PlantsHero/PlantsHero";
import CloneLab from "@/components/plants/CloneLab/CloneLab";
import PlantCatalog from "@/components/plants/Catalog/PlantCatalog";
import BasketBar from "@/components/plants/basket/BasketBar";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/plants", P.meta);
}

// Plants page — hero → Clone Lab → saare paudhe → neeche tairti पौध टोकरी
// Saara text yahin translate hokar client components ko jaata hai
export default async function Page({ params }) {
  const { lang } = await params;
  const t = (v) => tr(v, lang);
  const map = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, t(v)]));

  const clones = CLONES.map((c) => ({
    id: c.id,
    code: c.code,
    species: c.species,
    origin: t(c.origin),
    stat: { value: t(c.stat.value), label: t(c.stat.label) },
    strength: t(c.strength),
    land: t(c.land),
  }));
  const cloneCodes = Object.fromEntries(CLONES.map((c) => [c.id, c.code]));

  const plants = PLANTS.map((p) => ({
    id: p.id,
    cat: p.cat,
    wide: p.wide || false,
    theme: p.theme,
    image: p.image,
    name: t(p.name),
    text: t(p.text),
    tags: p.tags.map(t),
    variants: p.variants || null,
  }));

  // Tokri ke liye naam: "euc-p23" → "क्लोनल यूकेलिप्टस P23"
  const names = {};
  for (const p of plants) {
    if (p.variants) p.variants.forEach((v) => (names[`${p.id}-${v}`] = `${p.name} ${cloneCodes[v]}`));
    else names[p.id] = p.name;
  }

  const catalogUi = { ...map(P.catalog), filters: undefined };
  delete catalogUi.filters;

  return (
    <main>
      <PlantsHero lang={lang} t={P.hero} codes={CLONES.map((c) => c.code)} />

      <CloneLab
        head={{ eyebrow: t(P.lab.eyebrow), lead: t(P.lab.lead), accent: t(P.lab.accent) }}
        clones={clones}
        labels={map(P.lab.labels)}
        common={map(P.lab.common)}
        ui={{
          add: t(P.lab.add),
          added: t(P.catalog.added),
          ask: t(P.lab.ask),
          askText: t(P.catalog.askText),
          compareOpen: t(P.lab.compareOpen),
          compareClose: t(P.lab.compareClose),
          sources: t(P.lab.sources),
        }}
        image={{ src: "/images/pass/eucalyptus.webp", alt: t({ hi: "रूट ट्रेनर में क्लोनल यूकेलिप्टस", en: "Clonal eucalyptus in root trainers" }) }}
        whatsappHref={site.contact.whatsappHref}
        basketNames={names}
      />

      <PlantCatalog
        head={{ eyebrow: t(P.catalog.eyebrow), title: t(P.catalog.title) }}
        filters={P.catalog.filters.map((f) => ({ id: f.id, label: t(f.label) }))}
        plants={plants}
        ui={catalogUi}
        cloneCodes={cloneCodes}
        whatsappHref={site.contact.whatsappHref}
      />

      <BasketBar t={map(P.basket)} names={names} unit={t(P.catalog.unit)} whatsappHref={site.contact.whatsappHref} />
    </main>
  );
}
