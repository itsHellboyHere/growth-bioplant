// =========================================================
// Plants — listing + har paudhe ka apna page (/plants/[slug])
// Aam kisaan ki bhasha. Tathya "aamtaur par" wale anumaan hain — client se confirm karwao (TODO).
// Clone ki khaasiyat shodh-sroton se (SOURCES) — ICAR / ITC.
// =========================================================

export const PLANTS_PAGE = {
  meta: {
    title: { hi: "क्लोनल यूकेलिप्टस, फलदार व वन पौधे", en: "Clonal Eucalyptus, Fruit & Timber Saplings" },
    description: {
      hi: "सभी पौधे एक जगह — क्लोनल यूकेलिप्टस P23, 288, 405, 413, ताइवान पिंक अमरूद, ऐप्पल बेर, सागौन, महोगनी, मीलिया डुबिया। कटाई का समय, प्रति एकड़ पौधे और थोक ऑर्डर।",
      en: "All our saplings in one place — clonal eucalyptus P23, 288, 405, 413, Taiwan pink guava, apple ber, teak, mahogany, Melia dubia. Harvest time, plants per acre and bulk orders.",
    },
  },
  crumbs: { home: { hi: "होम", en: "Home" }, plants: { hi: "पौधे", en: "Plants" } },
  title: { hi: "हमारे पौधे", en: "Our plants" },
  intro: {
    hi: "बिजनौर की हमारी नर्सरी में तैयार स्वस्थ पौधे — अपनी ज़रूरत चुनिए, पौधा देखिए और WhatsApp पर रेट पूछिए।",
    en: "Healthy saplings raised at our Bijnor nursery — choose your need, see the plant and ask the rate on WhatsApp.",
  },
  trust: [
    { icon: "shield", text: { hi: "100% शुद्ध क्लोन", en: "100% true clones" } },
    { icon: "sprout", text: { hi: "रूट ट्रेनर में तैयार", en: "Raised in root trainers" } },
    { icon: "box", text: { hi: "थोक एवं खुदरा", en: "Bulk & retail" } },
    { icon: "truck", text: { hi: "पूरे भारत में डिलीवरी", en: "Delivery across India" } },
  ],

  goalsTitle: { hi: "आप क्या चाहते हैं?", en: "What do you want?" },
  goals: [
    {
      cat: "euc",
      icon: "factory",
      title: { hi: "लकड़ी / पेपर मिल से जल्दी कमाई", en: "Quick income from wood / paper mills" },
      time: { hi: "3–5 साल में कटाई", en: "Harvest in 3–5 years" },
      plant: { hi: "क्लोनल यूकेलिप्टस", en: "Clonal eucalyptus" },
    },
    {
      cat: "fruit",
      icon: "fruit",
      title: { hi: "फल बेचकर हर साल कमाई", en: "Yearly income from fruit" },
      time: { hi: "1–2 साल में फल", en: "Fruit in 1–2 years" },
      plant: { hi: "अमरूद, एप्पल बेर", en: "Guava, apple ber" },
    },
    {
      cat: "forest",
      icon: "tree",
      title: { hi: "लंबी अवधि की पक्की बचत", en: "Long-term, solid savings" },
      time: { hi: "6–20 साल", en: "6–20 years" },
      plant: { hi: "सागौन, महोगनी, मीलिया डुबिया", en: "Teak, mahogany, Melia dubia" },
    },
  ],

  tabs: [
    { id: "all", label: { hi: "सभी पौधे", en: "All plants" } },
    { id: "euc", label: { hi: "यूकेलिप्टस", en: "Eucalyptus" } },
    { id: "fruit", label: { hi: "फलदार", en: "Fruit" } },
    { id: "forest", label: { hi: "वन पौधे", en: "Forestry" } },
  ],
  search: { hi: "पौधा खोजें — जैसे P23, अमरूद", en: "Search — e.g. P23, guava" },
  empty: { hi: "कोई पौधा नहीं मिला। हमें कॉल करें — हम बताएँगे।", en: "No plant found. Call us — we'll help." },
  view: { hi: "विवरण देखें", en: "View details" },
  ask: { hi: "रेट पूछें", en: "Ask rate" },
  factLabels: {
    harvest: { hi: "कटाई / फल", en: "Harvest" },
    water: { hi: "पानी", en: "Water" },
    perAcre: { hi: "प्रति एकड़", en: "Per acre" },
  },

  // "कौन-सा यूकेलिप्टस लूँ?" — zameen se chunav
  soilTitle: { hi: "कौन-सा यूकेलिप्टस लूँ?", en: "Which eucalyptus should I pick?" },
  soilSub: {
    hi: "अपनी ज़मीन देखिए — उसी हिसाब से क्लोन चुनिए। फिर भी एक बार हमसे पक्का कर लें।",
    en: "Look at your land and pick the clone for it. Still, confirm once with us.",
  },
  soilPicks: [
    { land: { hi: "उपजाऊ दोमट ज़मीन", en: "Fertile loam" }, slug: "p23", why: { hi: "सबसे तेज़ बढ़त", en: "Fastest growth" } },
    { land: { hi: "सामान्य खेत", en: "Regular field" }, slug: "288", why: { hi: "रोग से लड़ने वाला", en: "Disease-resistant" } },
    { land: { hi: "कमज़ोर / कठिन ज़मीन", en: "Poor / tough land" }, slug: "405", why: { hi: "कठिन ज़मीन में टिकाऊ", en: "Holds up on tough land" } },
    { land: { hi: "ऊसर / रेतीली ज़मीन", en: "Alkaline / sandy land" }, slug: "413", why: { hi: "ऊसर में भी अच्छी पकड़", en: "Grows even on alkaline soil" } },
  ],

  help: {
    title: { hi: "समझ नहीं आ रहा कौन-सा पौधा लें?", en: "Not sure which plant to take?" },
    text: {
      hi: "अपनी ज़मीन, पानी और ज़रूरत बताइए — हम मुफ़्त में सही पौधा बताएँगे।",
      en: "Tell us your land, water and goal — we'll suggest the right plant, free.",
    },
    call: { hi: "कॉल करें", en: "Call" },
    whatsapp: { hi: "WhatsApp पर पूछें", en: "Ask on WhatsApp" },
    waText: {
      hi: "नमस्ते Growth Bioplant, मुझे पौधा चुनने में सलाह चाहिए।",
      en: "Hello Growth Bioplant, I need advice choosing a plant.",
    },
  },
};

// Detail page ke label
export const DETAIL = {
  rateNote: { hi: "रेट मात्रा और मौसम के हिसाब से — WhatsApp पर पूछें", en: "Rate depends on quantity and season — ask on WhatsApp" },
  qty: { hi: "कितने पौधे चाहिए?", en: "How many saplings?" },
  unit: { hi: "पौधे", en: "saplings" },
  order: { hi: "WhatsApp पर रेट पूछें", en: "Ask rate on WhatsApp" },
  call: { hi: "कॉल करें", en: "Call" },
  orderText: {
    hi: (name, qty) => `नमस्ते Growth Bioplant, मुझे ${name} के ${qty} पौधे चाहिए। कृपया रेट और डिलीवरी बताइए।`,
    en: (name, qty) => `Hello Growth Bioplant, I need ${qty} saplings of ${name}. Please share the rate and delivery.`,
  },
  why: { hi: "क्यों चुनें", en: "Why choose it" },
  how: { hi: "कैसे लगाएँ", en: "How to plant" },
  specs: { hi: "पूरी जानकारी", en: "Full details" },
  faq: { hi: "अक्सर पूछे जाने वाले सवाल", en: "Common questions" },
  related: { hi: "ये पौधे भी देखें", en: "You may also like" },
  back: { hi: "सभी पौधे", en: "All plants" },
  specLabels: {
    kind: { hi: "किस्म", en: "Type" },
    latin: { hi: "वैज्ञानिक नाम", en: "Botanical name" },
    use: { hi: "किस काम का", en: "Used for" },
    harvest: { hi: "कटाई / फल", en: "Harvest" },
    soil: { hi: "ज़मीन", en: "Land" },
    water: { hi: "पानी", en: "Water" },
    spacing: { hi: "दूरी", en: "Spacing" },
    perAcre: { hi: "प्रति एकड़", en: "Per acre" },
    form: { hi: "पौधा कैसे मिलेगा", en: "Supplied as" },
  },
  note: {
    hi: "ऊपर दी गई जानकारी आमतौर पर लागू होने वाले अनुमान हैं — असल नतीजे ज़मीन, पानी और देखभाल पर निर्भर करते हैं।",
    en: "The details above are typical estimates — real results depend on land, water and care.",
  },
  sources: {
    hi: "क्लोन की ख़ासियत के स्रोत: Indian Journal of Agroforestry (प्रयागराज, उ.प्र. परीक्षण, 2020); ITC — Clonal Forestry।",
    en: "Clone traits from: Indian Journal of Agroforestry (Prayagraj, UP trial, 2020); ITC — Clonal Forestry.",
  },
};

// ---------- Category ki saanjhi baatein ----------
export const CATEGORIES = {
  euc: {
    label: { hi: "क्लोनल यूकेलिप्टस", en: "Clonal eucalyptus" },
    steps: [
      { hi: "ज़मीन बताइए — हम सही क्लोन चुनने में मदद करेंगे", en: "Tell us your land — we'll help pick the right clone" },
      { hi: "बरसात (जुलाई–अगस्त) में, या सिंचाई हो तो फ़रवरी–मार्च में लगाइए", en: "Plant in the monsoon (July–Aug), or Feb–Mar with irrigation" },
      { hi: "3×2 मीटर की दूरी पर गड्ढे, गोबर की खाद डालकर", en: "Pits 3×2 m apart, with farmyard manure" },
      { hi: "पहले 1–2 साल सिंचाई और निराई — फिर पेड़ ख़ुद चलता है", en: "Water and weed for the first 1–2 years — then it takes off" },
    ],
    faq: [
      {
        q: { hi: "कौन-सा क्लोन लूँ?", en: "Which clone should I take?" },
        a: {
          hi: "उपजाऊ दोमट ज़मीन: P23 · सामान्य खेत: 288 · कमज़ोर ज़मीन: 405 · ऊसर / रेतीली ज़मीन: 413। फिर भी एक बार कॉल करके पक्का कर लें।",
          en: "Fertile loam: P23 · regular field: 288 · poor land: 405 · alkaline / sandy: 413. Still, call us once to confirm.",
        },
      },
      {
        q: { hi: "कटाई कब होगी और लकड़ी कहाँ बिकेगी?", en: "When is the harvest and where does the wood sell?" },
        a: {
          hi: "क्लोनल यूकेलिप्टस आमतौर पर 3–5 साल में कटाई लायक हो जाता है। लकड़ी पेपर मिल, बल्ली और प्लाई/लकड़ी के काम में बिकती है।",
          en: "Clonal eucalyptus is usually ready in 3–5 years. The wood sells to paper mills and for poles and timber.",
        },
      },
    ],
  },
  fruit: {
    label: { hi: "फलदार पौधा", en: "Fruit plant" },
    steps: [
      { hi: "धूप वाली, अच्छे जल-निकास वाली जगह चुनिए", en: "Pick a sunny, well-drained spot" },
      { hi: "जुलाई–सितंबर या फ़रवरी–मार्च में रोपाई कीजिए", en: "Plant in July–Sept or Feb–March" },
      { hi: "गड्ढे में गोबर की खाद और मिट्टी मिलाकर पौधा लगाइए", en: "Fill the pit with manure and soil, then plant" },
      { hi: "नियमित सिंचाई और समय पर छँटाई कीजिए", en: "Water regularly and prune on time" },
    ],
    faq: [
      {
        q: { hi: "फल कब से आने लगेंगे?", en: "When will it start fruiting?" },
        a: {
          hi: "ये किस्में जल्दी फल देती हैं — आमतौर पर पहले-दूसरे साल से। सही देखभाल से पैदावार हर साल बढ़ती है।",
          en: "These varieties fruit early — usually from the first or second year. With good care the yield grows every year.",
        },
      },
    ],
  },
  forest: {
    label: { hi: "वन / इमारती पौधा", en: "Timber tree" },
    steps: [
      { hi: "खेत की मेड़ पर या पूरे खेत में — योजना बनाइए", en: "Plan for the field border or the whole field" },
      { hi: "बरसात (जुलाई–अगस्त) में रोपाई सबसे अच्छी", en: "Monsoon (July–Aug) is the best time to plant" },
      { hi: "3×3 मीटर की दूरी पर गड्ढे, गोबर की खाद डालकर", en: "Pits 3×3 m apart, with farmyard manure" },
      { hi: "पहले 2–3 साल पानी और सुरक्षा का ध्यान रखिए", en: "Care for water and protection in the first 2–3 years" },
    ],
    faq: [
      {
        q: { hi: "क्या फ़सल के साथ लगा सकते हैं?", en: "Can I grow it with my crops?" },
        a: {
          hi: "हाँ — मेड़ पर या सही दूरी रखकर लगाएँ तो बीच में फ़सल चलती रहती है, और पेड़ लंबी अवधि की बचत बनते हैं।",
          en: "Yes — plant on the border or with proper spacing and your crops continue in between, while the trees become long-term savings.",
        },
      },
    ],
  },
};

// Sab pages pe saanjhe sawaal
export const COMMON_FAQ = [
  {
    q: { hi: "क्या आप थोक और खुदरा दोनों देते हैं?", en: "Do you sell both bulk and retail?" },
    a: { hi: "हाँ, थोक और खुदरा दोनों। मात्रा बताइए — रेट WhatsApp पर भेज देंगे।", en: "Yes, both. Tell us the quantity — we'll send the rate on WhatsApp." },
  },
  {
    q: { hi: "रेट कितना है?", en: "What is the rate?" },
    a: { hi: "रेट मात्रा और मौसम पर निर्भर करता है — WhatsApp या कॉल पर तुरंत बता देंगे।", en: "It depends on quantity and season — we'll tell you right away on WhatsApp or a call." },
  },
  {
    q: { hi: "डिलीवरी कहाँ तक करते हैं?", en: "Where do you deliver?" },
    a: { hi: "पूरे भारत में — किसी भी राज्य में। मात्रा और जगह बताइए, हम डिलीवरी तय कर देंगे।", en: "Across India — any state. Tell us the quantity and place and we'll arrange delivery." },
  },
];

// ---------- Paudhe ----------
// Tathya: aamtaur par lagu anumaan · `src` wali baat shodh-srot se
const EUC_COMMON = {
  cat: "euc",
  image: "/images/plants/eucalyptus.webp",
  photo: "/images/pass/eucalyptus.webp",
  theme: "sage",
  latin: "Eucalyptus (clone)",
  use: { hi: "पेपर मिल, बल्ली और लकड़ी", en: "Paper mills, poles and timber" },
  harvest: { hi: "3–5 साल", en: "3–5 years" },
  water: { hi: "मध्यम", en: "Medium" },
  spacing: { hi: "3 × 2 मीटर", en: "3 × 2 m" },
  perAcre: { hi: "~650 पौधे", en: "~650 plants" },
  form: { hi: "रूट ट्रेनर में तैयार पौधा", en: "Sapling in a root trainer" },
};

export const PLANTS = [
  {
    ...EUC_COMMON,
    slug: "p23",
    code: "P23",
    badge: { hi: "तेज़ बढ़त", en: "Fast growth" },
    latin: "Eucalyptus camaldulensis (clone P23)",
    name: { hi: "यूकेलिप्टस P23", en: "Eucalyptus P23" },
    short: { hi: "उपजाऊ ज़मीन के लिए — सबसे तेज़ बढ़त", en: "For fertile land — the fastest growth" },
    soil: { hi: "उपजाऊ दोमट / बलुई दोमट", en: "Fertile loam / sandy loam" },
    why: [
      { hi: "उत्तर प्रदेश के एक शोध-परीक्षण में 3 साल में लगभग 12 मीटर ऊँचाई", en: "About 12 m tall in 3 years in an Uttar Pradesh research trial" },
      { hi: "मोटा, सीधा तना — लकड़ी का अच्छा वज़न", en: "Thick, straight stem — good wood weight" },
      { hi: "उसी परीक्षण में बड़े पैमाने पर लगाने की सिफ़ारिश", en: "Recommended for large-scale planting in that trial" },
    ],
    sourced: true,
  },
  {
    ...EUC_COMMON,
    slug: "288",
    code: "288",
    badge: { hi: "रोग-प्रतिरोधी", en: "Disease-resistant" },
    latin: "Eucalyptus tereticornis (clone 288)",
    name: { hi: "यूकेलिप्टस 288", en: "Eucalyptus 288" },
    short: { hi: "सामान्य खेत के लिए — भरोसेमंद, रोग से लड़ने वाला", en: "For regular fields — dependable and disease-resistant" },
    soil: { hi: "सामान्य खेत (सलाह के लिए कॉल करें)", en: "Regular fields (call us for advice)" },
    why: [
      { hi: "ITC ने इसे रोग-प्रतिरोधी क्लोनों में चुना", en: "Shortlisted by ITC among disease-resistant clones" },
      { hi: "सालों से आज़माया हुआ व्यावसायिक क्लोन", en: "A commercial clone proven over the years" },
      { hi: "एक-जैसे, सीधे पेड़ — कटाई और बिक्री आसान", en: "Uniform, straight trees — easy to harvest and sell" },
    ],
    sourced: true,
  },
  {
    ...EUC_COMMON,
    slug: "405",
    code: "405",
    badge: { hi: "कठिन ज़मीन", en: "Tough land" },
    latin: "Eucalyptus (clone 405)",
    name: { hi: "यूकेलिप्टस 405", en: "Eucalyptus 405" },
    short: { hi: "कमज़ोर और कठिन ज़मीन के लिए", en: "For poor and difficult land" },
    soil: { hi: "कमज़ोर / कठिन ज़मीन", en: "Poor / difficult land" },
    why: [
      { hi: "कठिन ज़मीन के लिए अनुकूल क्लोनों में (ITC)", en: "Among the clones suited to difficult land (ITC)" },
      { hi: "ITC का व्यावसायिक रूप से आज़माया हुआ क्लोन", en: "A commercially proven ITC clone" },
      { hi: "जहाँ दूसरी फ़सल कम चलती है, वहाँ भी कमाई का रास्ता", en: "A way to earn even where other crops struggle" },
    ],
    sourced: true,
  },
  {
    ...EUC_COMMON,
    slug: "413",
    code: "413",
    badge: { hi: "ऊसर ज़मीन", en: "Alkaline land" },
    latin: "Eucalyptus camaldulensis (clone 413)",
    name: { hi: "यूकेलिप्टस 413", en: "Eucalyptus 413" },
    short: { hi: "ऊसर (क्षारीय) और रेतीली ज़मीन के लिए", en: "For alkaline and sandy land" },
    soil: { hi: "ऊसर (क्षारीय) / रेतीली", en: "Alkaline / sandy" },
    why: [
      { hi: "क्षारीय (ऊसर) ज़मीन के लिए अनुकूल (ITC)", en: "Suited to alkaline land (ITC)" },
      { hi: "खारी-रेतीली ज़मीन पर अच्छी पैदावार और ज़्यादा पौधे जीवित", en: "Good yield and high survival on saline sandy soil" },
      { hi: "ITC का व्यावसायिक क्लोन", en: "A commercial ITC clone" },
    ],
    sourced: true,
  },
  {
    slug: "taiwan-pink-guava",
    cat: "fruit",
    theme: "blush",
    image: "/images/plants/guava.webp",
    badge: { hi: "जल्दी फल", en: "Early fruiting" },
    latin: "Psidium guajava",
    name: { hi: "ताइवान पिंक अमरूद", en: "Taiwan Pink Guava" },
    short: { hi: "अंदर से गुलाबी, मीठा — मंडी में अच्छी माँग", en: "Pink inside and sweet — good market demand" },
    use: { hi: "फल — मंडी और सीधी बिक्री", en: "Fruit — market and direct sale" },
    harvest: { hi: "1–2 साल में फल", en: "Fruit in 1–2 years" },
    water: { hi: "नियमित", en: "Regular" },
    soil: { hi: "अच्छे जल-निकास वाली ज़मीन", en: "Well-drained land" },
    spacing: { hi: "8 × 8 फ़ीट (सघन बाग़)", en: "8 × 8 ft (dense orchard)" },
    perAcre: { hi: "~680 पौधे", en: "~680 plants" },
    form: { hi: "पॉली बैग में तैयार पौधा", en: "Sapling in a poly bag" },
    why: [
      { hi: "जल्दी फल देने वाली किस्म", en: "An early-bearing variety" },
      { hi: "गुलाबी गूदा, मीठा स्वाद — बाज़ार में पसंद", en: "Pink flesh, sweet taste — popular in the market" },
      { hi: "सघन बाग़ में कम जगह में ज़्यादा पौधे", en: "More plants in less space in a dense orchard" },
    ],
  },
  {
    slug: "thai-apple-ber",
    cat: "fruit",
    theme: "butter",
    image: "/images/plants/apple-ber.webp",
    badge: { hi: "कम पानी", en: "Low water" },
    latin: "Ziziphus mauritiana",
    name: { hi: "थाई एप्पल बेर", en: "Thai Apple Ber" },
    short: { hi: "बड़ा, कुरकुरा फल — कम पानी में भी", en: "Big, crunchy fruit — even on little water" },
    use: { hi: "फल — मंडी में बिक्री", en: "Fruit — market sale" },
    harvest: { hi: "पहले साल से फल", en: "Fruit from year one" },
    water: { hi: "कम", en: "Low" },
    soil: { hi: "सूखी और कम उपजाऊ ज़मीन भी", en: "Even dry, less fertile land" },
    spacing: { hi: "12 × 12 फ़ीट", en: "12 × 12 ft" },
    perAcre: { hi: "~300 पौधे", en: "~300 plants" },
    form: { hi: "पॉली बैग में तैयार पौधा", en: "Sapling in a poly bag" },
    why: [
      { hi: "कम पानी वाली ज़मीन के लिए अच्छा", en: "Good for low-water land" },
      { hi: "बड़ा, सेब जैसा कुरकुरा फल", en: "Big, apple-like crunchy fruit" },
      { hi: "जल्दी फल — जल्दी कमाई", en: "Early fruit — early income" },
    ],
  },
  {
    slug: "teak",
    cat: "forest",
    theme: "soil",
    image: "/images/plants/teak.webp",
    badge: { hi: "क़ीमती लकड़ी", en: "Premium timber" },
    latin: "Tectona grandis",
    name: { hi: "सागौन (टीक)", en: "Teak" },
    short: { hi: "क़ीमती इमारती लकड़ी — लंबी अवधि की बचत", en: "Valuable timber — long-term savings" },
    use: { hi: "इमारती लकड़ी, फ़र्नीचर", en: "Timber, furniture" },
    harvest: { hi: "15–20+ साल", en: "15–20+ years" },
    water: { hi: "कम–मध्यम", en: "Low–medium" },
    soil: { hi: "गहरी, जल-निकास वाली ज़मीन", en: "Deep, well-drained land" },
    spacing: { hi: "3 × 3 मीटर / मेड़ पर", en: "3 × 3 m / on borders" },
    perAcre: { hi: "~450 पौधे", en: "~450 plants" },
    form: { hi: "पॉली बैग में तैयार पौधा", en: "Sapling in a poly bag" },
    why: [
      { hi: "सबसे क़ीमती इमारती लकड़ियों में से एक", en: "One of the most valuable timbers" },
      { hi: "खेत की मेड़ पर लगाकर फ़सल भी चलती रहे", en: "Plant on the border and keep your crops going" },
      { hi: "बच्चों के भविष्य के लिए पक्की बचत", en: "Solid savings for your children's future" },
    ],
  },
  {
    slug: "mahogany",
    cat: "forest",
    theme: "sage",
    image: "/images/plants/mahogany.webp",
    badge: { hi: "फ़र्नीचर लकड़ी", en: "Furniture wood" },
    latin: "Swietenia macrophylla",
    name: { hi: "महोगनी", en: "Mahogany" },
    short: { hi: "सुंदर, टिकाऊ लकड़ी — फ़र्नीचर में माँग", en: "Beautiful, durable wood — in demand for furniture" },
    use: { hi: "फ़र्नीचर, इमारती लकड़ी", en: "Furniture, timber" },
    harvest: { hi: "15–20+ साल", en: "15–20+ years" },
    water: { hi: "मध्यम", en: "Medium" },
    soil: { hi: "उपजाऊ, नम ज़मीन", en: "Fertile, moist land" },
    spacing: { hi: "3 × 3 मीटर / मेड़ पर", en: "3 × 3 m / on borders" },
    perAcre: { hi: "~450 पौधे", en: "~450 plants" },
    form: { hi: "पॉली बैग में तैयार पौधा", en: "Sapling in a poly bag" },
    why: [
      { hi: "सुंदर रंग और टिकाऊ लकड़ी", en: "Beautiful colour and durable wood" },
      { hi: "फ़र्नीचर बाज़ार में लगातार माँग", en: "Steady demand in the furniture market" },
      { hi: "लंबी अवधि का निवेश", en: "A long-term investment" },
    ],
  },
  {
    slug: "melia-dubia",
    cat: "forest",
    theme: "butter",
    image: "/images/plants/melia.webp",
    badge: { hi: "तेज़ बढ़त", en: "Fast growing" },
    latin: "Melia dubia",
    name: { hi: "मीलिया डुबिया", en: "Melia dubia" },
    short: { hi: "तेज़ बढ़ने वाला वन पौधा — प्लाईवुड के लिए", en: "A fast-growing tree — for plywood" },
    use: { hi: "प्लाईवुड, लकड़ी", en: "Plywood, timber" },
    harvest: { hi: "6–8 साल", en: "6–8 years" },
    water: { hi: "मध्यम", en: "Medium" },
    soil: { hi: "ज़्यादातर ज़मीन में", en: "Most kinds of land" },
    spacing: { hi: "3 × 3 मीटर", en: "3 × 3 m" },
    perAcre: { hi: "~450 पौधे", en: "~450 plants" },
    form: { hi: "पॉली बैग में तैयार पौधा", en: "Sapling in a poly bag" },
    why: [
      { hi: "वन पौधों में तेज़ बढ़त", en: "Fast growth among timber trees" },
      { hi: "प्लाईवुड उद्योग में माँग", en: "In demand with the plywood industry" },
      { hi: "सागौन से पहले कमाई", en: "Earns before teak does" },
    ],
  },
];

export const plantBySlug = (slug) => PLANTS.find((p) => p.slug === slug);
