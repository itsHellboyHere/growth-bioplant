import { notFound } from "next/navigation";
import { tr, localize, LOCALES } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { site } from "@/lib/site";
import { PLANTS_PAGE as P, DETAIL as D, CATEGORIES, COMMON_FAQ, PLANTS, plantBySlug } from "@/content/plants";
import { localizePlant, waHref } from "@/lib/plants";
import PlantTop from "@/components/plant/PlantTop/PlantTop";
import MobileOrderBar from "@/components/plant/PlantTop/MobileOrderBar";
import PlantWhy from "@/components/plant/PlantSections/PlantWhy";
import PlantSteps from "@/components/plant/PlantSections/PlantSteps";
import PlantSpecs from "@/components/plant/PlantSections/PlantSpecs";
import PlantFaq from "@/components/plant/PlantSections/PlantFaq";
import RelatedPlants from "@/components/plant/PlantSections/RelatedPlants";

// Har paudhe ka apna page — /plants/p23, /en/plants/teak ...
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => PLANTS.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const p = plantBySlug(slug);
  if (!p) return {};
  return pageMetadata(lang, `/plants/${slug}`, {
    title: { hi: `${p.name.hi} — पौधा`, en: `${p.name.en} — sapling` },
    description: {
      hi: `${p.short.hi}। ${p.harvest.hi} · ${p.perAcre.hi} प्रति एकड़। थोक एवं खुदरा — Growth Bioplant, बिजनौर।`,
      en: `${p.short.en}. ${p.harvest.en} · ${p.perAcre.en} per acre. Bulk & retail — Growth Bioplant, Bijnor.`,
    },
  });
}

export default async function Page({ params }) {
  const { lang, slug } = await params;
  const raw = plantBySlug(slug);
  if (!raw) notFound();
  const t = (v) => tr(v, lang);
  const plant = localizePlant(raw, lang);
  const cat = CATEGORIES[raw.cat];
  const L = { ...Object.fromEntries(Object.entries(D).map(([k, v]) => [k, typeof v === "object" && "hi" in v && typeof v.hi === "string" ? t(v) : v])) };
  L.specLabels = Object.fromEntries(Object.entries(D.specLabels).map(([k, v]) => [k, t(v)]));

  const orderMessage = D.orderText[lang](plant.name, "{qty}");
  const askPrefix = t({ hi: "नमस्ते Growth Bioplant, मुझे इस पौधे का रेट चाहिए:", en: "Hello Growth Bioplant, I'd like the rate for:" });

  const specRows = [
    [L.specLabels.kind, plant.catLabel],
    [L.specLabels.latin, plant.latin],
    [L.specLabels.use, plant.use],
    [L.specLabels.harvest, plant.harvest],
    [L.specLabels.soil, plant.soil],
    [L.specLabels.water, plant.water],
    [L.specLabels.spacing, plant.spacing],
    [L.specLabels.perAcre, plant.perAcre],
    [L.specLabels.form, plant.form],
  ];

  const faq = [...cat.faq, ...COMMON_FAQ].map((f) => ({ q: t(f.q), a: t(f.a) }));

  // Milte-julte: pehle usi category ke, phir baaki
  const related = [
    ...PLANTS.filter((p) => p.cat === raw.cat && p.slug !== slug),
    ...PLANTS.filter((p) => p.cat !== raw.cat),
  ]
    .slice(0, 3)
    .map((p) => {
      const lp = localizePlant(p, lang);
      return { ...lp, href: localize(lang, `/plants/${p.slug}`), waHref: waHref(`${askPrefix} ${lp.name}`) };
    });

  const cardLabels = {
    view: t(P.view),
    ask: t(P.ask),
    factLabels: Object.fromEntries(Object.entries(P.factLabels).map(([k, v]) => [k, t(v)])),
  };

  return (
    <main>
      <PlantTop
        lang={lang}
        plant={plant}
        L={L}
        crumbs={{ home: t(P.crumbs.home), plants: t(P.crumbs.plants) }}
        orderMessage={orderMessage}
        trust={P.trust.map((x) => t(x.text))}
      />
      <PlantWhy title={L.why} items={plant.why} />
      <PlantSteps title={L.how} steps={cat.steps.map(t)} />
      <PlantSpecs title={L.specs} rows={specRows} note={L.note} sources={plant.sourced ? L.sources : null} />
      <PlantFaq title={L.faq} items={faq} />
      <RelatedPlants
        title={L.related}
        plants={related}
        labels={cardLabels}
        backHref={localize(lang, "/plants")}
        backLabel={L.back}
      />
      <div style={{ height: 24 }} />
      <MobileOrderBar
        name={plant.name}
        label={t(P.ask)}
        wa={waHref(`${askPrefix} ${plant.name}`)}
        phoneHref={site.contact.phoneHref}
        callLabel={L.call}
      />
    </main>
  );
}
