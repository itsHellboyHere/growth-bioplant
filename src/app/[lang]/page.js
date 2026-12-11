import Hero from "@/components/home/Hero/Hero";

export default async function Home({ params }) {
  const { lang } = await params;
  return (
    <main>
      <Hero lang={lang} />
    </main>
  );
}
