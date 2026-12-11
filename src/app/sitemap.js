import { site } from "@/lib/site";

// Dono languages — Hindi (/) aur English (/en), hreflang ke saath
export default function sitemap() {
  return [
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
