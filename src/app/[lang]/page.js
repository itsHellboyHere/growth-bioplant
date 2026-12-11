import Hero from "@/components/home/Hero/Hero";
import Highlights from "@/components/home/Highlights/Highlights";

export default async function Home({ params }) {
  const { lang } = await params;
  return (
    <main>
      <Hero lang={lang} />
      <Highlights lang={lang} />
    </main>
  );
}
