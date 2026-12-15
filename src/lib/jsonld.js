import { localize, tr } from "@/i18n/config";
import { site } from "@/lib/site";

// Structured data (schema.org JSON-LD) — Google ko saaf batata hai: ye kaun-si nursery hai,
// kahan hai, kya bechti hai, kaise sampark karein. Sirf wahi likha hai jo page par dikhta bhi hai.
// Jaanch: https://search.google.com/test/rich-results

const abs = (lang, path = "/") => site.url + localize(lang, path);

// Nursery — local business (Google Maps / "nursery near me" ke liye sabse zaroori)
export function businessJsonLd(lang) {
  const t = (v) => tr(v, lang);
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "GardenStore"],
    "@id": site.url + "/#business",
    name: site.name,
    alternateName: "ग्रोथ बायो प्लांट",
    description: t(site.description),
    url: abs(lang, "/"),
    logo: site.url + "/icons/icon-512.png",
    image: [site.url + "/images/home/nursery-rows.webp", site.url + "/images/gallery/g03-rows.webp"],
    telephone: site.contact.phone.replace(/\s/g, ""),
    email: site.contact.email,
    foundingDate: String(site.foundedYear),
    founder: { "@type": "Person", name: "Sunil" },
    address: {
      "@type": "PostalAddress",
      streetAddress: lang === "hi" ? "ग्राम सैदपुर" : "Village Saidpur",
      addressLocality: lang === "hi" ? "चांदपुर" : "Chandpur",
      addressRegion: lang === "hi" ? "उत्तर प्रदेश" : "Uttar Pradesh",
      addressCountry: "IN",
    },
    areaServed: { "@type": "Country", name: "India" },
    knowsAbout: [
      "Clonal eucalyptus saplings P23, 288, 405, 413",
      "Taiwan pink guava saplings",
      "Apple ber saplings",
      "Teak, mahogany and Melia dubia saplings",
      "Agroforestry",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.contact.phone.replace(/\s/g, ""),
      email: site.contact.email,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["Hindi", "English"],
    },
  };
}

// Website — naam aur bhasha
export function websiteJsonLd(lang) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": site.url + "/#website",
    name: site.name,
    url: abs(lang, "/"),
    inLanguage: lang === "hi" ? "hi-IN" : "en-IN",
    publisher: { "@id": site.url + "/#business" },
  };
}

// Breadcrumb — search result mein URL ki jagah "होम › पौधे › P23" jaisa raasta
// items: [{ name, path }] — pehla hamesha home
export function breadcrumbJsonLd(lang, items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(lang, it.path),
    })),
  };
}

export const HOME_CRUMB = { hi: "होम", en: "Home" };
