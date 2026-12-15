import { Suspense } from "react";
import { LOCALES } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { PLANTS, plantBySlug } from "@/content/plants";
import PlantDetail from "@/components/plant/PlantDetail";
import PlantSkeleton from "@/components/plant/PlantSkeleton/PlantSkeleton";

// Har paudhe ka apna page — /plants/p23, /en/plants/teak ...
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => PLANTS.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const p = plantBySlug(slug);
  if (!p) return {};
  return pageMetadata(lang, `/plants/${slug}`, {
    title: { hi: `${p.name.hi} के पौधे — थोक व खुदरा, बिजनौर`, en: `${p.name.en} Saplings — Bulk & Retail from Bijnor` },
    description: {
      hi: `${p.short.hi}। ${p.harvest.hi} · ${p.perAcre.hi} प्रति एकड़। थोक एवं खुदरा — Growth Bioplant, बिजनौर।`,
      en: `${p.short.en}. ${p.harvest.en} · ${p.perAcre.en} per acre. Bulk & retail — Growth Bioplant, Bijnor.`,
    },
    image: p.image,
  });
}

// URL (params) await nahi karte — seedha PlantDetail ko promise, <Suspense> ke andar.
// Bahar ka skeleton asli layout jaisa, taaki click karte hi page turant dikhe.
export default function Page({ params }) {
  return (
    <Suspense fallback={<PlantSkeleton />}>
      <PlantDetail params={params} />
    </Suspense>
  );
}
