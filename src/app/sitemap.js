import { site } from "@/lib/site";
import { PLANTS } from "@/content/plants";

// Dono languages — Hindi (/) aur English (/en), hreflang ke saath
export default function sitemap() {
  const page = (path, priority) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    priority,
    alternates: { languages: { "hi-IN": `${site.url}${path}`, "en-IN": `${site.url}/en${path}` } },
  });
  return [
    page("/plants", 0.9),
    page("/how-we-grow", 0.8),
    page("/gallery", 0.6),
    page("/contact", 0.8),
    ...PLANTS.map((p) => page(`/plants/${p.slug}`, 0.8)),
    {
      url: site.url,
      lastModified: new Date(),
      priority: 1,
      alternates: { languages: { "hi-IN": site.url, "en-IN": `${site.url}/en` } },
    },
    {
      url: `${site.url}/en`,
      lastModified: new Date(),
      priority: 0.9,
      alternates: { languages: { "hi-IN": site.url, "en-IN": `${site.url}/en` } },
    },
  ];
}
