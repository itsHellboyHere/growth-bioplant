import Hero from "@/components/home/Hero/Hero";
import FeaturedPlants from "@/components/home/FeaturedPlants/FeaturedPlants";
import PaudhReveal from "@/components/home/PaudhReveal/PaudhReveal";
import PaudhPass from "@/components/home/PaudhPass/PaudhPass";

export default async function Home({ params }) {
  const { lang } = await params;
  return (
    <main>
      <Hero lang={lang} />
      <FeaturedPlants lang={lang} />
      <PaudhReveal lang={lang} />
      <PaudhPass lang={lang} />
    </main>
  );
}
