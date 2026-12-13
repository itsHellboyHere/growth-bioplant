// =========================================================
// Plants page — saara text + data ek jagah
// ⚠️ TODO: client se poori list, kismein aur jaankari confirm karni hai.
// Clone ki jaankari shodh-sroton se (neeche `lab.sources`) — client se bhi confirm karwao.
// =========================================================

export const PLANTS_PAGE = {
  meta: {
    title: { hi: "हमारे पौधे", en: "Our Plants" },
    description: {
      hi: "क्लोनल यूकेलिप्टस P23, 288, 405, 413, फलदार और वन पौधे — थोक एवं खुदरा, बिजनौर (उत्तर प्रदेश) से।",
      en: "Clonal eucalyptus P23, 288, 405, 413, fruit and forestry saplings — bulk & retail from Bijnor, Uttar Pradesh.",
    },
  },

  hero: {
    eyebrow: { hi: "हमारी नर्सरी · बिजनौर", en: "Our nursery · Bijnor" },
    lead: { hi: "हर खेत के लिए,", en: "For every field," },
    accent: { hi: "सही पौधा।", en: "the right sapling." },
    text: {
      hi: "उन्नत क्लोनल यूकेलिप्टस से लेकर फलदार और वन पौधों तक — चुनिए, टोकरी में जोड़िए और WhatsApp पर भेज दीजिए।",
      en: "From improved clonal eucalyptus to fruit and forestry saplings — pick, add to your basket and send it on WhatsApp.",
    },
    jumpLab: { hi: "यूकेलिप्टस क्लोन", en: "Eucalyptus clones" },
    jumpAll: { hi: "सभी पौधे", en: "All plants" },
  },

  lab: {
    eyebrow: { hi: "क्लोन लैब", en: "Clone Lab" },
    lead: { hi: "चार क्लोन,", en: "Four clones," },
    accent: { hi: "हर एक की अपनी ख़ासियत।", en: "each with its own strength." },
    labels: {
      species: { hi: "प्रजाति", en: "Species" },
      origin: { hi: "स्रोत", en: "Origin" },
      strength: { hi: "ख़ास बात", en: "Strength" },
      land: { hi: "ज़मीन", en: "Land" },
      use: { hi: "उपयोग", en: "Use" },
      harvest: { hi: "कटाई", en: "Harvest" },
    },
    common: {
      use: { hi: "पेपर-पल्प और लकड़ी", en: "Paper pulp and wood" },
      harvest: { hi: "क्लोनल खेती में लगभग 3–4 साल", en: "About 3–4 years in clonal farming" },
    },
    add: { hi: "टोकरी में जोड़ें", en: "Add to basket" },
    ask: { hi: "इस क्लोन के बारे में पूछें", en: "Ask about this clone" },
    compareOpen: { hi: "चारों की तुलना देखें", en: "Compare all four" },
    compareClose: { hi: "तुलना बंद करें", en: "Hide comparison" },
    sources: {
      hi: "* जानकारी शोध-स्रोतों से: Srivastav व अन्य (2020), Indian Journal of Agroforestry — प्रयागराज, उ.प्र. परीक्षण; Kulkarni, ITC — Clonal Forestry; Kamalakannan व अन्य (2023)। अपने खेत के लिए सही क्लोन हमसे पूछें।",
      en: "* From research sources: Srivastav et al. (2020), Indian Journal of Agroforestry — Prayagraj, UP trial; Kulkarni, ITC — Clonal Forestry; Kamalakannan et al. (2023). Ask us which clone suits your field.",
    },
  },

  catalog: {
    eyebrow: { hi: "पौधों की सूची", en: "Plant list" },
    title: { hi: "चुनिए, जोड़िए, भेजिए।", en: "Pick, add, send." },
    filters: [
      { id: "all", label: { hi: "सभी", en: "All" } },
      { id: "euc", label: { hi: "यूकेलिप्टस", en: "Eucalyptus" } },
      { id: "fruit", label: { hi: "फलदार", en: "Fruit" } },
      { id: "forest", label: { hi: "वन पौधे", en: "Forestry" } },
    ],
    add: { hi: "जोड़ें", en: "Add" },
    added: { hi: "जुड़ गया", en: "Added" },
    details: { hi: "विवरण", en: "Details" },
    ask: { hi: "WhatsApp पर पूछें", en: "Ask on WhatsApp" },
    qty: { hi: "कितने पौधे?", en: "How many saplings?" },
    pickClone: { hi: "क्लोन चुनें", en: "Choose clone" },
    close: { hi: "बंद करें", en: "Close" },
    unit: { hi: "पौधे", en: "saplings" },
    askText: {
      hi: "नमस्ते Growth Bioplant, मुझे इसके बारे में जानकारी चाहिए:",
      en: "Hello Growth Bioplant, I'd like to know about:",
    },
  },

  basket: {
    title: { hi: "पौध टोकरी", en: "Sapling basket" },
    kinds: { hi: "किस्में", en: "kinds" },
    view: { hi: "देखें", en: "View" },
    hide: { hi: "छोटा करें", en: "Hide" },
    send: { hi: "WhatsApp पर भेजें", en: "Send on WhatsApp" },
    clear: { hi: "खाली करें", en: "Clear" },
    remove: { hi: "हटाएँ", en: "Remove" },
    total: { hi: "कुल", en: "Total" },
    waHello: { hi: "नमस्ते Growth Bioplant, मुझे ये पौधे चाहिए:", en: "Hello Growth Bioplant, I'd like these saplings:" },
    waAsk: { hi: "कृपया रेट और डिलीवरी बताइए।", en: "Please share the rate and delivery details." },
  },
};

// ---------- 4 clones (Clone Lab) ----------
// Har bात shodh-srot se — `*` wali baat ka srot `lab.sources` mein
export const CLONES = [
  {
    id: "p23",
    code: "P23",
    species: "E. camaldulensis",
    origin: { hi: "—", en: "—" },
    stat: { value: { hi: "12.3 मी.", en: "12.3 m" }, label: { hi: "3 साल में ऊँचाई — UP परीक्षण*", en: "height in 3 years — UP trial*" } },
    strength: {
      hi: "तेज़ बढ़त और मोटा तना — प्रयागराज (उ.प्र.) के परीक्षण में बड़े पैमाने पर लगाने की सिफ़ारिश*",
      en: "Fast growth and a thick stem — recommended for large-scale planting in a Prayagraj (UP) trial*",
    },
    land: { hi: "बलुई दोमट ज़मीन पर परखा गया*", en: "Tested on sandy loam soil*" },
  },
  {
    id: "288",
    code: "288",
    species: "E. tereticornis",
    origin: { hi: "ITC भद्राचलम का व्यावसायिक क्लोन*", en: "ITC Bhadrachalam commercial clone*" },
    stat: { value: { hi: "रोग-प्रतिरोधी", en: "Disease-resistant" }, label: { hi: "ITC की चुनी हुई सूची में*", en: "on ITC's shortlist*" } },
    strength: {
      hi: "ITC ने इसे रोग-प्रतिरोधी क्लोनों में चुना — आज़माया हुआ भरोसेमंद क्लोन*",
      en: "Shortlisted by ITC among disease-resistant clones — a proven, dependable clone*",
    },
    land: { hi: "अपने खेत के लिए हमसे सलाह लें", en: "Ask us about your field" },
  },
  {
    id: "405",
    code: "405",
    species: "—",
    origin: { hi: "ITC का व्यावसायिक क्लोन*", en: "ITC commercial clone*" },
    stat: { value: { hi: "कठिन ज़मीन", en: "Tough land" }, label: { hi: "के लिए अनुकूल*", en: "adaptable*" } },
    strength: {
      hi: "कमज़ोर और कठिन ज़मीन (refractory sites) के लिए अनुकूल क्लोनों में*",
      en: "Among the clones adaptable to poor, difficult (refractory) sites*",
    },
    land: { hi: "कमज़ोर / कठिन ज़मीन*", en: "Poor / difficult land*" },
  },
  {
    id: "413",
    code: "413",
    species: "E. camaldulensis",
    origin: { hi: "ITC का व्यावसायिक क्लोन*", en: "ITC commercial clone*" },
    stat: { value: { hi: "क्षारीय ज़मीन", en: "Alkaline soil" }, label: { hi: "पर भी अच्छी पकड़*", en: "holds up well*" } },
    strength: {
      hi: "खारी-रेतीली ज़मीन पर अच्छी पैदावार और ज़्यादा पौधे जीवित रहे*",
      en: "Good productivity and survival on saline sandy soil*",
    },
    land: { hi: "क्षारीय और खारी-रेतीली ज़मीन*", en: "Alkaline and saline-sandy land*" },
  },
];

// ---------- Catalogue ----------
// TODO: client se poori list. Images: public/images/plants/ (transparent)
export const PLANTS = [
  {
    id: "euc",
    cat: "euc",
    wide: true,
    theme: "sage",
    image: "/images/plants/eucalyptus.webp",
    name: { hi: "क्लोनल यूकेलिप्टस", en: "Clonal Eucalyptus" },
    text: {
      hi: "रूट ट्रेनर में तैयार उन्नत क्लोन — P23, 288, 405 और 413। 100% शुद्ध एवं स्वस्थ पौधे।",
      en: "Improved clones raised in root trainers — P23, 288, 405 and 413. 100% true and healthy saplings.",
    },
    tags: [
      { hi: "तीव्र विकास", en: "Fast growth" },
      { hi: "थोक व खुदरा", en: "Bulk & retail" },
    ],
    variants: ["p23", "288", "405", "413"],
  },
  {
    id: "guava",
    cat: "fruit",
    theme: "blush",
    image: "/images/plants/guava.webp",
    name: { hi: "ताइवान पिंक अमरूद", en: "Taiwan Pink Guava" },
    text: {
      hi: "जल्दी फल देने वाली किस्म — अंदर से गुलाबी, स्वाद में मीठा।",
      en: "An early-bearing variety — pink inside, sweet to taste.",
    },
    tags: [{ hi: "अधिक उत्पादन", en: "High yield" }],
  },
  {
    id: "apple-ber",
    cat: "fruit",
    theme: "butter",
    image: "/images/plants/apple-ber.webp",
    name: { hi: "थाई एप्पल बेर", en: "Thai Apple Ber" },
    text: {
      hi: "बड़ा, कुरकुरा फल — कम पानी में भी अच्छी पैदावार।",
      en: "Big, crunchy fruit — a good harvest even on little water.",
    },
    tags: [{ hi: "कम पानी", en: "Low water" }],
  },
  {
    id: "teak",
    cat: "forest",
    theme: "soil",
    image: "/images/plants/teak.webp",
    name: { hi: "सागौन (टीक)", en: "Teak" },
    text: {
      hi: "मज़बूत और क़ीमती इमारती लकड़ी — खेत की मेड़ पर लंबी अवधि की कमाई।",
      en: "Strong, valuable timber — long-term income from your field border.",
    },
    tags: [{ hi: "इमारती लकड़ी", en: "Timber" }],
  },
  {
    id: "mahogany",
    cat: "forest",
    theme: "sage",
    image: "/images/plants/mahogany.webp",
    name: { hi: "महोगनी", en: "Mahogany" },
    text: {
      hi: "सुंदर, टिकाऊ लकड़ी वाला पेड़ — फ़र्नीचर के लिए माँग में।",
      en: "Beautiful, durable wood — in demand for furniture.",
    },
    tags: [{ hi: "फ़र्नीचर लकड़ी", en: "Furniture wood" }],
  },
  {
    id: "melia",
    cat: "forest",
    theme: "butter",
    image: "/images/plants/melia.webp",
    name: { hi: "मीलिया डुबिया", en: "Melia dubia" },
    text: {
      hi: "तेज़ बढ़ने वाला वन पौधा — प्लाईवुड और लकड़ी के लिए।",
      en: "A fast-growing forestry tree — for plywood and timber.",
    },
    tags: [{ hi: "तेज़ बढ़त", en: "Fast growing" }],
  },
];
