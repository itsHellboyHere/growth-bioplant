import JsonLd from "@/components/JsonLd/JsonLd";
import { breadcrumbJsonLd, HOME_CRUMB } from "@/lib/jsonld";
import { NAV_ITEMS } from "@/content/nav";
import { tr } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { GALLERY } from "@/content/gallery";
import GalleryIntro from "@/components/gallery/GalleryIntro/GalleryIntro";
import FileBand from "@/components/gallery/FileBand/FileBand";
import HelpCta from "@/components/plants/HelpCta/HelpCta";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/gallery", { ...GALLERY.meta, image: "/images/gallery/g03-rows.webp" });
}

// "गैलरी" — नर्सरी की फ़ाइलें: har file khulti hai aur photos mez par phail jaati hain
export default async function Page({ params }) {
  const { lang } = await params;
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd(lang, [
          { name: tr(HOME_CRUMB, lang), path: "/" },
          { name: tr(NAV_ITEMS.find((n) => n.href === "/gallery").label, lang), path: "/gallery" },
        ])}
      />
      <GalleryIntro lang={lang} t={GALLERY.intro} files={GALLERY.files} />
      {GALLERY.files.map((file) => (
        <FileBand key={file.id} lang={lang} file={file} ui={GALLERY.ui} />
      ))}
      <HelpCta lang={lang} t={GALLERY.help} />
    </main>
  );
}
