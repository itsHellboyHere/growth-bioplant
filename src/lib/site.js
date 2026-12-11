// Brand + site details — ek hi jagah. Domain / contact final hone pe yahin update karo.
export const site = {
  name: "Growth Bioplant",
  tagline: {
    hi: "आपकी भरोसेमंद पौधों की नर्सरी",
    en: "Your Trusted Plant Nursery",
  },
  description: {
    hi: "Growth Bioplant — 10 से अधिक वर्षों के अनुभव के साथ स्वस्थ और उत्तम गुणवत्ता वाले पौधे उगाने वाली भरोसेमंद नर्सरी।",
    en: "Growth Bioplant — a trusted plant nursery with over a decade of experience growing healthy, high-quality plants.",
  },
  foundedYear: 2016,
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  colors: {
    sand: "#fbf6ee",
    terracotta: "#c4552f",
    soil: "#2a1a12",
    sprout: "#47960a",
    background: "#fbf6ee",
  },
};
