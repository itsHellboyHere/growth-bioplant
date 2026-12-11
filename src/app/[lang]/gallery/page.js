import PageStub from "@/components/PageStub/PageStub";
import { PAGES } from "@/content/pages";
import { pageMetadata } from "@/i18n/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/gallery", PAGES.gallery.meta);
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <PageStub lang={lang} page={PAGES.gallery} />;
}
