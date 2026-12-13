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

  // Contact — phone asli hai (client ke ad se). TODO wali cheezein placeholder hain, baad mein badlo.
  contact: {
    phone: "+91 97561 93808", // dikhane ke liye
    phoneDisplay: "97561 93808", // navbar jaisi tight jagah ke liye
    phoneHref: "tel:+919756193808",
    whatsappHref: "https://wa.me/919756193808",
    email: "info@growthbioplant.in", // TODO: asli email
    address: {
      // Client ka diya hua pata (PIN code abhi nahi mila)
      hi: "ग्राम सैदपुर, तहसील चांदपुर, ज़िला बिजनौर, उत्तर प्रदेश",
      en: "Village Saidpur, Tehsil Chandpur, District Bijnor, Uttar Pradesh",
    },
    hours: {
      // TODO: asli timing
      hi: "सोम–रवि · सुबह 8 से शाम 7 बजे",
      en: "Mon–Sun · 8 AM to 7 PM",
    },
    // TODO: client ka Google Maps pin mile to yahan exact link lagao (abhi search link)
    mapsHref: "https://www.google.com/maps/search/?api=1&query=Saidpur%2C+Chandpur%2C+Bijnor%2C+Uttar+Pradesh",
  },

  social: {
    // TODO: asli links
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
  },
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
