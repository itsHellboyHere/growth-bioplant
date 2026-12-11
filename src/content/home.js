// Home page ka saara text + images — { hi, en }. 
// Images: public/images/home/ — ChatGPT se generate (Creator Monk account). src null karo to placeholder dikhega.
export const HOME = {
  meta: {
    title: {
      hi: "Growth Bioplant — स्वस्थ फल व वानिकी पौधों की भरोसेमंद नर्सरी",
      en: "Growth Bioplant — Trusted Nursery for Healthy Fruit & Forestry Plants",
    },
  },

  hero: {
    titleLead: { hi: "सेहतमंद पौधे,", en: "Healthy plants," },
    titleAccent: { hi: "धैर्य से उगाए।", en: "grown with patience." },
    text: {
      hi: "ताइवान पिंक अमरूद से लेकर फल और वानिकी के पौधे — हमारी अपनी नर्सरी में तैयार, सीधे आपके खेत के लिए।",
      en: "From Taiwan Pink guava to fruit and forestry saplings — raised in our own nursery, ready for your farm.",
    },
    call: { hi: "कॉल करें", en: "Call" },
    explore: { label: { hi: "पौधे देखें", en: "Explore plants" }, href: "/plants" },

    // Scroll ke baad poori screen wali photo pe
    caption: { hi: "हमारी मिट्टी से, आपके खेत तक।", en: "From our soil to your farm." },
    captionSub: {
      hi: "स्वस्थ पौधे · पूरे उत्तर प्रदेश में थोक सप्लाई",
      en: "Healthy saplings · Bulk supply across Uttar Pradesh",
    },

    images: {
      // Beech wala arch → scroll pe poori screen. Landscape 16:9, 2400×1350
      main: {
        src: "/images/home/nursery-rows.webp",
        alt: { hi: "नर्सरी में ग्रो बैग में अमरूद के पौधों की कतारें", en: "Rows of guava saplings in grow bags at the nursery" },
        placeholder: "GPT · nursery rows · 16:9",
      },
      // Left tilted card. Portrait 4:5, 1200×1500
      left: {
        src: "/images/home/pink-guava.webp",
        alt: { hi: "कटा हुआ ताइवान पिंक अमरूद", en: "Taiwan Pink guava cut in half" },
        placeholder: "GPT · pink guava · 4:5",
      },
      // Right tilted card. Portrait 4:5, 1200×1500
      right: {
        src: "/images/home/sapling-hands.webp",
        alt: { hi: "हाथों में ग्रो बैग वाला पौधा", en: "Hands holding a sapling in a grow bag" },
        placeholder: "GPT · sapling in hands · 4:5",
      },
    },
  },

  // 4 featured plants — TODO: client se asli list/varieties confirm karni hai (abhi placeholder)
  // Images: public/images/plants/ — ChatGPT se, transparent background
  featured: {
    eyebrow: { hi: "हमारे खास पौधे", en: "Featured plants" },
    titleLead: { hi: "आपके खेत के लिए", en: "Plants picked" },
    titleAccent: { hi: "चुने हुए पौधे।", en: "for your farm." },
    viewAll: { label: { hi: "सभी पौधे देखें", en: "View all plants" }, href: "/plants" },
    order: { hi: "ऑर्डर करें", en: "Call to order" },
    details: { hi: "विवरण", en: "Details" },

    // rows: har row mein 2 card — ek default thoda bada (bento), hover pe jo chhuo wo bada
    items: [
      {
        slug: "guava",
        theme: "blush",
        size: "wide",
        image: "/images/plants/guava.webp",
        eyebrow: { hi: "सबसे ज़्यादा माँग", en: "Bestseller" },
        name: { hi: "ताइवान पिंक अमरूद", en: "Taiwan Pink Guava" },
        text: {
          hi: "जल्दी फल देने वाली किस्म — अंदर से गुलाबी, स्वाद में मीठा।",
          en: "An early-bearing variety — pink inside, sweet to taste.",
        },
        tags: [
          { hi: "अधिक उत्पादन", en: "High yield" },
          { hi: "थोक में उपलब्ध", en: "Bulk ready" },
        ],
        href: "/plants",
      },
      {
        slug: "mango",
        theme: "butter",
        size: "narrow",
        image: "/images/plants/mango.webp",
        eyebrow: { hi: "कलमी पौधा", en: "Grafted" },
        name: { hi: "आम्रपाली आम", en: "Amrapali Mango" },
        text: {
          hi: "बौनी किस्म, हर साल फल — घने बाग़ के लिए बढ़िया।",
          en: "A dwarf variety that fruits every year — ideal for dense orchards.",
        },
        tags: [
          { hi: "घनी बागवानी", en: "Dense planting" },
          { hi: "हर साल फल", en: "Regular bearer" },
        ],
        href: "/plants",
      },
      {
        slug: "apple-ber",
        theme: "sage",
        size: "narrow",
        image: "/images/plants/apple-ber.webp",
        eyebrow: { hi: "जल्दी फल", en: "Quick to fruit" },
        name: { hi: "थाई एप्पल बेर", en: "Thai Apple Ber" },
        text: {
          hi: "बड़ा, कुरकुरा फल — कम पानी में भी अच्छी पैदावार।",
          en: "Big, crunchy fruit — a good harvest even on little water.",
        },
        tags: [
          { hi: "कम पानी", en: "Low water" },
          { hi: "अच्छा मुनाफ़ा", en: "Good returns" },
        ],
        href: "/plants",
      },
      {
        slug: "agroforestry",
        theme: "soil",
        size: "wide",
        image: "/images/plants/agroforestry.webp",
        eyebrow: { hi: "कृषि वानिकी", en: "Agroforestry" },
        name: { hi: "इमारती लकड़ी के पौधे", en: "Timber Saplings" },
        text: {
          hi: "सागौन, महोगनी और मीलिया डुबिया — फसल के साथ उगने वाली कमाई।",
          en: "Teak, mahogany and Melia dubia — timber that grows alongside your crops.",
        },
        tags: [
          { hi: "सागौन", en: "Teak" },
          { hi: "महोगनी", en: "Mahogany" },
          { hi: "मीलिया डुबिया", en: "Melia dubia" },
        ],
        href: "/plants",
      },
    ],
  },

  // "पौध" reveal — poori screen ka drone video ek bade shabd mein simat jaata hai
  // Video: scripts/build-paudh-video.sh se (public/paudh/), loop mein chalta hai
  paudh: {
    video: {
      desktop: { src: "/paudh/drone-d.mp4", poster: "/paudh/poster-d.webp" },
      mobile: { src: "/paudh/drone-m.mp4", poster: "/paudh/poster-m.webp" },
    },
    // Bada shabd jiske andar video dikhta hai (client ki tagline: "पौध नर्सरी")
    word: { hi: "पौध", en: "Grow" },
    caption: { hi: "हमारी नर्सरी · उत्तर प्रदेश", en: "Our nursery · Uttar Pradesh" },
    sub: { hi: "2016 से, हर पौधा हाथ से तैयार।", en: "Since 2016, every sapling raised by hand." },
    // Aakhri screen — headline + ginte hue numbers + chalti patti (21st.dev: Number Ticker + Marquee)
    end: {
      eyebrow: { hi: "क्यों Growth Bioplant", en: "Why Growth Bioplant" },
      lead: { hi: "आपका खेत,", en: "Your farm," },
      accent: { hi: "हमारी पौध।", en: "our saplings." },
      line: {
        hi: "कलमी फलदार और वन पौधे — थोक में, पूरे उत्तर प्रदेश में डिलीवरी।",
        en: "Grafted fruit and forestry saplings — in bulk, delivered across Uttar Pradesh.",
      },
      // TODO: client se asli numbers lene hain (abhi placeholder)
      stats: [
        { to: 10, suffix: "+", label: { hi: "साल का भरोसा", en: "years of trust" } },
        { to: 40, suffix: "+", label: { hi: "फल व वन पौधों की किस्में", en: "fruit & forestry varieties" } },
        { to: 150000, suffix: "+", label: { hi: "पौधे हर सीज़न", en: "saplings every season" } },
      ],
      // Chalti patti — tone = dot ka rang
      varieties: [
        { hi: "ताइवान पिंक अमरूद", en: "Taiwan Pink Guava", tone: "guava" },
        { hi: "आम", en: "Mango", tone: "mango" },
        { hi: "सेब-बेर", en: "Apple Ber", tone: "ber" },
        { hi: "नींबू", en: "Lemon", tone: "lemon" },
        { hi: "कटहल", en: "Jackfruit", tone: "leaf" },
        { hi: "सागौन", en: "Teak", tone: "wood" },
        { hi: "महोगनी", en: "Mahogany", tone: "wood" },
        { hi: "पपीता", en: "Papaya", tone: "mango" },
      ],
    },
    call: { hi: "थोक ऑर्डर के लिए कॉल करें", en: "Call for bulk orders" },
    alt: {
      hi: "ड्रोन से नर्सरी का नज़ारा — शेड-नेट के नीचे पौधों की लंबी कतारें",
      en: "Drone flight over the nursery — long rows of saplings under shade nets",
    },
  },
};
