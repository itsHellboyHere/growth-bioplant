import { site } from "@/lib/site";

export default function manifest() {
  return {
    name: site.name,
    short_name: "Growth Bioplant",
    lang: "hi",
    description: site.description.en,
    start_url: "/",
    display: "standalone",
    background_color: site.colors.background,
    theme_color: site.colors.background,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
