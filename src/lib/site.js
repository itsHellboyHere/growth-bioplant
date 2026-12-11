// Single source of truth for brand + site details.
// Update these once the domain / contact info is final.
export const site = {
  name: "Growth Bioplant",
  tagline: "Your Trusted Plant Nursery",
  description:
    "Growth Bioplant — a trusted plant nursery with over a decade of experience growing healthy, high-quality plants.",
  foundedYear: 2016,
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  colors: {
    forest: "#00340e",
    leaf: "#47960a",
    background: "#ffffff",
  },
};
