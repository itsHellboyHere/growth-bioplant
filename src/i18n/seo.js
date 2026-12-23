import { DEFAULT_LOCALE, LOCALES, localize, tr } from "./config";
import { site } from "@/lib/site";

// hreflang — Google ko batata hai "is page ka Hindi version ye hai, English ye"
export function alternatesFor(lang, path = "/") {
  const languages = Object.fromEntries(
    LOCALES.map((l) => [l === "hi" ? "hi-IN" : "en-IN", localize(l, path)])
  );
  languages["x-default"] = localize(DEFAULT_LOCALE, path);
  return { canonical: localize(lang, path), languages };
}

// pageMetadata("en", "/", { title: {hi, en}, description: {hi, en}, image: "/images/..." })
// image: WhatsApp/Facebook par link share hone par dikhne wali photo (na do to site ki default OG image)
export function pageMetadata(lang, path, { title, description, image } = {}) {
  const t = title ? tr(title, lang) : undefined;
  const d = description ? tr(description, lang) : undefined;
  return {
    ...(t ? { title: t } : {}),
    ...(d ? { description: d } : {}),
    alternates: alternatesFor(lang, path),
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      url: localize(lang, path),
      ...(t ? { title: t } : {}),
      ...(d ? { description: d } : {}),
      ...(image ? { images: [{ url: image, alt: t || site.name }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...(t ? { title: t } : {}),
      ...(d ? { description: d } : {}),
      ...(image ? { images: [image] } : {}),
    },
  };
}
