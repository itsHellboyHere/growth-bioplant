// "हम पौधे कैसे उगाते हैं" (/how-we-grow) — Klimt Wine jaisa: beech mein 3D gamla scroll pe ghoomta hai
// 3D model: public/models/monstera.glb (Blender mein hamare rang mein badla — media-src/monstera/retheme.py)

export const GROW = {
  meta: {
    title: { hi: "क्लोनल पौधे कैसे तैयार होते हैं", en: "How Our Clonal Saplings Are Raised" },
    description: {
      hi: "मदर प्लांट की कलम से जड़ें, बढ़वार और रोपाई को तैयार पौधे तक — Growth Bioplant (बिजनौर) में हर क्लोनल पौधा कैसे तैयार होता है।",
      en: "From a mother-plant cutting to roots, growth and a ready-to-plant sapling — how every clonal sapling is raised at Growth Bioplant, Bijnor.",
    },
  },

  loading: { hi: "मिट्टी तैयार हो रही है", en: "Preparing the soil" },

  hero: {
    lead: { hi: "मिट्टी से", en: "From soil" },
    accent: { hi: "मज़बूती तक", en: "to strength" },
    text: {
      hi: "Growth Bioplant — जहाँ हर पौधा कलम से लेकर आपके खेत तक हमारे हाथों से गुज़रता है।",
      en: "Growth Bioplant — where every plant passes through our hands, from cutting to your field.",
    },
    pill: { hi: "हमारी प्रक्रिया", en: "Our process" },
    hint: { hi: "स्क्रॉल करें", en: "Scroll to explore" },
  },

  // Word-by-word gehra hota paragraph (Klimt ka "The Esterházy family…")
  reveal: {
    eyebrow: { hi: "हमारी कहानी", en: "Behind the nursery" },
    text: {
      hi: "दस साल से ज़्यादा से हम मिट्टी, पानी और धूप को समझकर पौधे उगा रहे हैं। हर पौधा एक कलम से शुरू होता है — और आपके खेत तक मज़बूत होकर पहुँचता है।",
      en: "For over a decade we have grown plants by understanding soil, water and sun. Every plant starts as a single cutting — and reaches your field strong.",
    },
  },

  // 4 chapter — "01 कलम" bada heading, baayein bada vaakya, daayein jaankari
  chapters: [
    {
      id: "cutting",
      bg: "#e9ddc9",
      name: { hi: "कलम", en: "Cutting" },
      lead: {
        hi: "अच्छी बढ़वार वाले मदर प्लांट से चुनी हुई कलम।",
        en: "A cutting chosen from a proven mother plant.",
      },
      title: { hi: "हर पौधा अपनी माँ जैसा", en: "True to its mother" },
      text: {
        hi: "क्लोन होने से हर पौधा अपने मदर प्लांट जैसा ही बनता है — एक जैसी बढ़त, एक जैसी फ़सल।",
        en: "Being a clone, every sapling turns out like its mother — even growth, even harvest.",
      },
      chips: [
        { hi: "मदर प्लांट से", en: "From mother plants" },
        { hi: "P23 · 288 · 405 · 413", en: "P23 · 288 · 405 · 413" },
      ],
    },
    {
      id: "roots",
      bg: "#dccab0",
      name: { hi: "जड़ें", en: "Roots" },
      lead: {
        hi: "हर कलम का अपना सेल, अपनी मिट्टी।",
        en: "Every cutting gets its own cell of soil.",
      },
      title: { hi: "रूट ट्रेनर में जड़ें", en: "Rooted in root trainers" },
      text: {
        hi: "जड़ें नीचे की ओर बढ़ती हैं और आपस में उलझती नहीं — इसलिए खेत में लगाते समय जड़ें टूटती नहीं।",
        en: "Roots grow downward without tangling — so they don't tear when you plant them out.",
      },
      chips: [
        { hi: "अलग-अलग सेल", en: "One cell per plant" },
        { hi: "बिना उलझी जड़ें", en: "Untangled roots" },
      ],
    },
    {
      id: "growth",
      bg: "#d6dec2",
      name: { hi: "बढ़वार", en: "Growth" },
      lead: {
        hi: "धूप और हवा में धीरे-धीरे मज़बूत।",
        en: "Toughened slowly in sun and wind.",
      },
      title: { hi: "बढ़वार और हार्डनिंग", en: "Growth & hardening" },
      text: {
        hi: "नई पत्तियाँ खुलती हैं, फिर पौधे को खुली धूप-हवा की आदत डाली जाती है, ताकि खेत में लगते ही वह मुरझाए नहीं।",
        en: "New leaves open, then the plant is eased into open sun and wind, so it doesn't wilt once it's in your field.",
      },
      chips: [
        { hi: "धूप-हवा में मज़बूत", en: "Hardened in sun" },
        { hi: "स्वस्थ पत्तियाँ", en: "Healthy leaves" },
      ],
    },
    {
      id: "ready",
      bg: "#efdcae",
      name: { hi: "तैयार पौधा", en: "Ready" },
      lead: {
        hi: "थोक हो या खुदरा — पूरे भारत में।",
        en: "Bulk or retail — anywhere in India.",
      },
      title: { hi: "खेत के लिए तैयार", en: "Ready for your field" },
      text: {
        hi: "मज़बूत जड़ों वाला स्वस्थ पौधा, खेत में लगाने को तैयार — और आपके दरवाज़े तक डिलीवरी।",
        en: "A healthy plant with a strong root plug, ready to plant — delivered to your door.",
      },
      chips: [
        { hi: "थोक एवं खुदरा", en: "Bulk & retail" },
        { hi: "पूरे भारत में डिलीवरी", en: "Delivery across India" },
      ],
    },
  ],

  model: { src: "/models/monstera.glb", draco: "/draco/" },
  alt: {
    hi: "टेराकोटा गमले में लगा हरा पौधा, लकड़ी के स्टैंड पर — स्क्रॉल करने पर घूमता है",
    en: "A green plant in a terracotta pot on a wooden stand — it turns as you scroll",
  },
  fallback: "/images/plants/eucalyptus.webp",

  // CC-BY-4.0 — model banane wale ka naam dena zaroori hai
  credit: {
    hi: "3D मॉडल “Monstera Deliciosa Potted Mid-Century plant” — Giora (Sketchfab), CC BY 4.0। रंग Growth Bioplant के लिए बदले गए।",
    en: "3D model “Monstera Deliciosa Potted Mid-Century plant” by Giora (Sketchfab), CC BY 4.0. Colours adapted for Growth Bioplant.",
    href: "https://sketchfab.com/3d-models/monstera-deliciosa-potted-mid-century-plant-1ab9bf841df04c07b1819be596327629",
    license: "http://creativecommons.org/licenses/by/4.0/",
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
      hi: "नमस्ते Growth Bioplant, मुझे पौधे चाहिए। कृपया रेट और डिलीवरी बताइए।",
      en: "Hello Growth Bioplant, I need saplings. Please share the rate and delivery.",
    },
  },
};
