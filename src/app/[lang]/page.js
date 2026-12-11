import Hero from "@/components/home/Hero/Hero";
import FeaturedPlants from "@/components/home/FeaturedPlants/FeaturedPlants";
import OrchardScroll from "@/components/home/OrchardScroll/OrchardScroll";

export default async function Home({ params }) {
  const { lang } = await params;
  return (
    <main>
      <Hero lang={lang} />
      <FeaturedPlants lang={lang} />
      <OrchardScroll lang={lang} />
    </main>
  );
}
