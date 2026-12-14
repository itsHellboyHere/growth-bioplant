// "हम पौधे कैसे उगाते हैं" (/how-we-grow) — saara text { hi, en }
// Beech ka paudha Blender se render hua hai: media-src/grow-3d/grow.py → public/images/grow/g001…g180.webp

export const GROW = {
  meta: {
    title: { hi: "हम पौधे कैसे उगाते हैं", en: "How We Grow" },
    description: {
      hi: "मदर प्लांट की कलम से रूट ट्रेनर, जड़ें, बढ़वार और तैयार पौधे तक — Growth Bioplant में क्लोनल यूकेलिप्टस कैसे तैयार होता है।",
      en: "From a mother-plant cutting to root trainers, roots, growth and a ready sapling — how clonal eucalyptus is raised at Growth Bioplant.",
    },
  },

  crumbs: {
    home: { hi: "होम", en: "Home" },
    page: { hi: "कैसे उगाते हैं", en: "How we grow" },
  },

  intro: {
    eyebrow: { hi: "हमारी प्रक्रिया", en: "Our process" },
    lead: { hi: "एक कलम से", en: "From one cutting" },
    accent: { hi: "मज़बूत पौधे तक", en: "to a sturdy sapling" },
    text: {
      hi: "हर क्लोनल यूकेलिप्टस पौधा चार चरणों से गुज़रता है। नीचे स्क्रॉल करें और पौधे को उगते हुए देखें।",
      en: "Every clonal eucalyptus sapling goes through four stages. Scroll down and watch one grow.",
    },
    hint: { hi: "स्क्रॉल करें", en: "Scroll" },
  },

  loading: { hi: "पौधा तैयार हो रहा है", en: "Growing your sapling" },
  stageLabel: { hi: "चरण", en: "Stage" },

  // frames: [from, to] — 180 frames mein se is chapter ka hissa
  stages: [
    {
      id: "cutting",
      frames: [1, 30],
      bg: "#fbf6ee",
      title: { hi: "कलम", en: "The cutting" },
      text: {
        hi: "अच्छी बढ़वार वाले मदर प्लांट से चुनी हुई कलम ली जाती है। क्लोन होने से हर पौधा अपने मदर प्लांट जैसा ही बनता है — एक जैसी बढ़त, एक जैसी फ़सल।",
        en: "A cutting is taken from a proven, fast-growing mother plant. Being a clone, every sapling turns out like its mother — even growth, even harvest.",
      },
      chips: [
        { hi: "मदर प्लांट से", en: "From mother plants" },
        { hi: "P23 · 288 · 405 · 413", en: "P23 · 288 · 405 · 413" },
      ],
    },
    {
      id: "roots",
      frames: [30, 80],
      bg: "#f1e6d6",
      title: { hi: "रूट ट्रेनर में जड़ें", en: "Roots in a root trainer" },
      text: {
        hi: "कलम रूट ट्रेनर के अलग सेल में लगती है। जड़ें नीचे की ओर बढ़ती हैं और आपस में उलझती नहीं — इसलिए खेत में लगाते समय जड़ें टूटती नहीं।",
        en: "Each cutting gets its own root-trainer cell. Roots grow downward without tangling with the next plant — so they don't tear when you plant them out.",
      },
      chips: [
        { hi: "अलग-अलग सेल", en: "One cell per plant" },
        { hi: "बिना उलझी जड़ें", en: "Untangled roots" },
      ],
    },
    {
      id: "growth",
      frames: [80, 150],
      bg: "#e9eedb",
      title: { hi: "बढ़वार और हार्डनिंग", en: "Growth & hardening" },
      text: {
        hi: "नई पत्तियाँ खुलती हैं और तना ऊपर बढ़ता है। फिर पौधे को धीरे-धीरे खुली धूप और हवा में रखा जाता है, ताकि खेत में लगते ही वह मुरझाए नहीं।",
        en: "New leaves open and the stem climbs. The sapling is then moved step by step into open sun and wind, so it doesn't wilt once it's in your field.",
      },
      chips: [
        { hi: "धूप-हवा में मज़बूत", en: "Toughened in sun" },
        { hi: "नई लाल पत्तियाँ", en: "Fresh red flush" },
      ],
    },
    {
      id: "ready",
      frames: [150, 180],
      bg: "#f7ecd2",
      title: { hi: "तैयार पौधा", en: "Ready to plant" },
      text: {
        hi: "मज़बूत जड़ों वाला स्वस्थ पौधा, खेत में लगाने को तैयार। थोक और खुदरा दोनों — पूरे भारत में डिलीवरी।",
        en: "A healthy sapling with a strong root plug, ready for your field. Bulk and retail — delivered across India.",
      },
      chips: [
        { hi: "थोक एवं खुदरा", en: "Bulk & retail" },
        { hi: "पूरे भारत में डिलीवरी", en: "Delivery across India" },
      ],
    },
  ],

  frames: { count: 180, path: "/images/grow/g", ext: ".webp" },
  alt: {
    hi: "रूट ट्रेनर के सेल में यूकेलिप्टस की कलम से जड़ें और पत्तियाँ उगकर पूरा पौधा बनता हुआ",
    en: "A eucalyptus cutting in a root-trainer cell growing roots and leaves into a full sapling",
  },

  help: {
    title: { hi: "अपने खेत के लिए पौधे चाहिए?", en: "Need saplings for your land?" },
    text: {
      hi: "मात्रा और जगह बताइए — हम रेट, सही क्लोन और डिलीवरी बता देंगे।",
      en: "Tell us the quantity and place — we'll share the rate, the right clone and delivery.",
    },
    call: { hi: "कॉल करें", en: "Call" },
    whatsapp: { hi: "WhatsApp पर पूछें", en: "Ask on WhatsApp" },
    waText: {
      hi: "नमस्ते Growth Bioplant, मुझे यूकेलिप्टस के पौधे चाहिए। कृपया रेट और डिलीवरी बताइए।",
      en: "Hello Growth Bioplant, I need eucalyptus saplings. Please share the rate and delivery.",
    },
  },
};
