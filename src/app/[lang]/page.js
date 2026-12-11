import ComingSoon from "@/components/ComingSoon/ComingSoon";

export default async function Home({ params }) {
  const { lang } = await params;
  return <ComingSoon lang={lang} />;
}
