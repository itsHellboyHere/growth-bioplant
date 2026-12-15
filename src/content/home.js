// Home page ka saara text + images — { hi, en }. 
// Images: public/images/home/ — ChatGPT se generate (Creator Monk account). src null karo to placeholder dikhega.
export const HOME = {
  meta: {
    // Home ka title — brand + sabse zyada dhoondha jaane wala kaam + jagah (SEO)
    title: {
      hi: "Growth Bioplant — क्लोनल यूकेलिप्टस नर्सरी, बिजनौर (UP)",
      en: "Growth Bioplant — Clonal Eucalyptus Nursery, Bijnor (UP)",
    },
    description: {
      hi: "क्लोनल यूकेलिप्टस P23, 288, 405, 413, ताइवान पिंक अमरूद व वन पौधे — 2016 से। थोक एवं खुदरा, पूरे भारत में डिलीवरी। कॉल 97561 93808।",
      en: "Clonal eucalyptus P23, 288, 405, 413, Taiwan pink guava and timber saplings since 2016. Bulk & retail, delivered across India. Call 97561 93808.",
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
      hi: "स्वस्थ पौधे · पूरे भारत में थोक सप्लाई",
      en: "Healthy saplings · Bulk supply across India",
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

  // 4 featured plants — यूकेलिप्टस client ke poster se pakka; baaki TODO: client se confirm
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
        // Client ki asli pehchaan — "उन्नत क्लोनल यूकेलिप्टस नर्सरी" (unke poster se)
        slug: "eucalyptus",
        theme: "sage",
        size: "wide",
        image: "/images/plants/eucalyptus.webp",
        eyebrow: { hi: "हमारी पहचान", en: "Our specialty" },
        name: { hi: "क्लोनल यूकेलिप्टस", en: "Clonal Eucalyptus" },
        text: {
          hi: "P23, 288, 405 और 413 — तेज़ बढ़त और ऊँची पैदावार वाली प्रसिद्ध किस्में।",
          en: "P23, 288, 405 and 413 — proven clones for fast growth and high yield.",
        },
        tags: [
          { hi: "100% शुद्ध एवं स्वस्थ", en: "100% true & healthy" },
          { hi: "तीव्र विकास", en: "Fast growth" },
          { hi: "थोक व खुदरा", en: "Bulk & retail" },
        ],
        href: "/plants",
      },
      {
        slug: "guava",
        theme: "blush",
        size: "narrow",
        image: "/images/plants/guava.webp",
        eyebrow: { hi: "फलदार", en: "Fruit plant" },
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
        slug: "apple-ber",
        theme: "butter",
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
    caption: { hi: "हमारी नर्सरी · बिजनौर, उत्तर प्रदेश", en: "Our nursery · Bijnor, Uttar Pradesh" },
    sub: { hi: "2016 से, हर पौधा हाथ से तैयार।", en: "Since 2016, every sapling raised by hand." },
    // Aakhri screen — headline + ginte hue numbers + chalti patti (21st.dev: Number Ticker + Marquee)
    end: {
      eyebrow: { hi: "क्यों Growth Bioplant", en: "Why Growth Bioplant" },
      lead: { hi: "आपका खेत,", en: "Your farm," },
      accent: { hi: "हमारी पौध।", en: "our saplings." },
      line: {
        hi: "क्लोनल यूकेलिप्टस, फलदार और वन पौधे — थोक व खुदरा, पूरे भारत में डिलीवरी।",
        en: "Clonal eucalyptus, fruit and forestry saplings — bulk & retail, delivered across India.",
      },
      // TODO: client se asli numbers lene hain (abhi placeholder)
      stats: [
        { to: 10, suffix: "+", label: { hi: "साल का भरोसा", en: "years of trust" } },
        { to: 40, suffix: "+", label: { hi: "फल व वन पौधों की किस्में", en: "fruit & forestry varieties" } },
        { to: 150000, suffix: "+", label: { hi: "पौधे हर सीज़न", en: "saplings every season" } },
      ],
      // Chalti patti — tone = dot ka rang
      varieties: [
        { hi: "यूकेलिप्टस P23", en: "Eucalyptus P23", tone: "euc" },
        { hi: "यूकेलिप्टस 288", en: "Eucalyptus 288", tone: "euc" },
        { hi: "यूकेलिप्टस 405", en: "Eucalyptus 405", tone: "euc" },
        { hi: "यूकेलिप्टस 413", en: "Eucalyptus 413", tone: "euc" },
        { hi: "ताइवान पिंक अमरूद", en: "Taiwan Pink Guava", tone: "guava" },
        { hi: "थाई एप्पल बेर", en: "Thai Apple Ber", tone: "ber" },
        { hi: "सागौन", en: "Teak", tone: "wood" },
        { hi: "महोगनी", en: "Mahogany", tone: "wood" },
        { hi: "मीलिया डुबिया", en: "Melia dubia", tone: "leaf" },
      ],
    },
    call: { hi: "थोक ऑर्डर के लिए कॉल करें", en: "Call for bulk orders" },
    alt: {
      hi: "ड्रोन से नर्सरी का नज़ारा — शेड-नेट के नीचे पौधों की लंबी कतारें",
      en: "Drone flight over the nursery — long rows of saplings under shade nets",
    },
  },

  // "पौध पास" — thok order ka boarding pass. Scroll pe ticket banti hai:
  // raasta → details (split-flap board) → mohar → stub fatta hai → WhatsApp/call
  // Images: public/images/pass/ (Muse se)
  pass: {
    eyebrow: { hi: "थोक ऑर्डर कैसे होता है", en: "How a bulk order works" },
    lead: { hi: "एक कॉल,", en: "One call," },
    accent: { hi: "और पौधे आपके खेत तक।", en: "and saplings reach your farm." },
    kind: { hi: "पौध पास · थोक", en: "Sapling Pass · Bulk" },
    photo: {
      src: "/images/pass/eucalyptus.webp",
      alt: { hi: "रूट ट्रेनर में क्लोनल यूकेलिप्टस के पौधे", en: "Clonal eucalyptus saplings in root trainers" },
    },
    from: {
      code: { hi: "GBP", en: "GBP" },
      name: { hi: "Growth Bioplant नर्सरी", en: "Growth Bioplant Nursery" },
      sub: { hi: "बिजनौर, उत्तर प्रदेश", en: "Bijnor, Uttar Pradesh" },
    },
    to: {
      code: { hi: "खेत", en: "FARM" },
      name: { hi: "आपका खेत", en: "Your farm" },
      sub: { hi: "पूरे भारत में", en: "Anywhere in India" },
    },
    // Split-flap: pehle decoys palatte hain, aakhri value pe rukta hai
    fields: [
      {
        label: { hi: "किस्म", en: "Variety" },
        roll: {
          hi: ["ताइवान पिंक अमरूद", "यूकेलिप्टस 288", "यूकेलिप्टस 413", "यूकेलिप्टस P23"],
          en: ["Taiwan Pink Guava", "Eucalyptus 288", "Eucalyptus 413", "Eucalyptus P23"],
        },
      },
      {
        label: { hi: "संख्या", en: "Quantity" },
        roll: {
          hi: ["500 पौधे", "2,000 पौधे", "25,000 पौधे", "10,000 पौधे"],
          en: ["500 saplings", "2,000 saplings", "25,000 saplings", "10,000 saplings"],
        },
      },
      {
        label: { hi: "पैकिंग", en: "Packing" },
        roll: {
          hi: ["बंडल", "पॉली बैग", "क्रेट", "रूट ट्रेनर ट्रे"],
          en: ["Bundles", "Poly bags", "Crates", "Root-trainer trays"],
        },
      },
      {
        label: { hi: "पहुँच", en: "Arrives" },
        roll: {
          hi: ["10 दिन", "7 दिन", "2 दिन", "3–5 दिन"],
          en: ["10 days", "7 days", "2 days", "3–5 days"],
        },
      },
    ],
    stamp: { hi: "बुक्ड", en: "BOOKED" },
    stub: {
      passNo: { hi: "पास नं.", en: "Pass no." },
      number: "GB-2612-0412",
      gate: { hi: "गेट", en: "Gate" },
      gateValue: { hi: "WhatsApp", en: "WhatsApp" },
      note: { hi: "बुकिंग हर मौसम खुली", en: "Booking open all seasons" },
      whatsapp: { hi: "WhatsApp पर बुक करें", en: "Book on WhatsApp" },
      call: { hi: "कॉल करें", en: "Call now" },
    },
    // Station rail — train ke station jaise, scroll ke saath roshan
    stations: [
      {
        image: "/images/pass/call.webp",
        title: { hi: "कॉल / WhatsApp", en: "Call / WhatsApp" },
        line: { hi: "किस्म, संख्या, जगह बताइए", en: "Tell us variety, count, place" },
      },
      {
        image: "/images/pass/sorting.webp",
        title: { hi: "छँटाई", en: "Hand-picked" },
        line: { hi: "सिर्फ़ स्वस्थ, कलमी पौधे", en: "Only healthy grafted plants" },
      },
      {
        image: "/images/pass/packing.webp",
        title: { hi: "पैकिंग", en: "Packed" },
        line: { hi: "जड़ें नम, पैकिंग सुरक्षित", en: "Roots moist, packed safe" },
      },
      {
        image: "/images/pass/truck.webp",
        title: { hi: "डिलीवरी", en: "Delivered" },
        line: { hi: "ट्रक से सीधे खेत तक", en: "By truck, to your field" },
      },
    ],
  },

  // "किसानों की बात" — scroll pe cards ki gaddi (deck), upar wala card ud jaata hai.
  // ⚠️ Abhi sab NAMOONA (template) hain — asli review milne pe text badlo aur sample: false karo.
  //    Nakli naam/baatein asli review ki tarah mat chhapna.
  voices: {
    eyebrow: { hi: "किसानों की बात", en: "From our farmers" },
    lead: { hi: "जिन्होंने लगाया,", en: "Planted by them," },
    accent: { hi: "उन्हीं की ज़ुबानी।", en: "in their own words." },
    sampleLabel: { hi: "नमूना", en: "Sample" },
    plantedLabel: { hi: "पौधे लगाए", en: "Saplings planted" },
    items: [
      {
        sample: true,
        variety: { hi: "यूकेलिप्टस P23", en: "Eucalyptus P23" },
        quote: {
          hi: "[किसान की असली बात — P23 कब लगाया, बढ़त कैसी रही, कटाई पर क्या मिला]",
          en: "[Farmer's real words — when they planted P23, how it grew, what the harvest gave]",
        },
        name: { hi: "[किसान का नाम]", en: "[Farmer's name]" },
        place: { hi: "[गाँव, ज़िला]", en: "[Village, District]" },
        planted: "—",
      },
      {
        sample: true,
        variety: { hi: "यूकेलिप्टस 413", en: "Eucalyptus 413" },
        quote: {
          hi: "[असली बात — थोक ऑर्डर, पौधों की सेहत और डिलीवरी का अनुभव]",
          en: "[Real words — the bulk order, sapling health and delivery experience]",
        },
        name: { hi: "[किसान का नाम]", en: "[Farmer's name]" },
        place: { hi: "[गाँव, ज़िला]", en: "[Village, District]" },
        planted: "—",
      },
      {
        sample: true,
        variety: { hi: "ताइवान पिंक अमरूद", en: "Taiwan Pink Guava" },
        quote: {
          hi: "[असली बात — पहला फल कब आया और बाज़ार में भाव कैसा मिला]",
          en: "[Real words — when the first fruit came and the market price it fetched]",
        },
        name: { hi: "[किसान का नाम]", en: "[Farmer's name]" },
        place: { hi: "[गाँव, ज़िला]", en: "[Village, District]" },
        planted: "—",
      },
      {
        sample: true,
        variety: { hi: "सागौन / महोगनी", en: "Teak / Mahogany" },
        quote: {
          hi: "[असली बात — खेत की मेड़ पर वन पौधे लगाने का अनुभव]",
          en: "[Real words — growing timber saplings along the field border]",
        },
        name: { hi: "[किसान का नाम]", en: "[Farmer's name]" },
        place: { hi: "[गाँव, ज़िला]", en: "[Village, District]" },
        planted: "—",
      },
    ],
  },

  // Aakhri CTA — "भोर का खेत": scroll pe suraj uthta hai, yूकेलिप्टस ke paudhe zameen se ugte hain
  // (idea: 21st.dev "Tideline CTA" — lehar ki jagah paudhon ki kataarein)
  cta: {
    eyebrow: { hi: "बुकिंग खुली है · हर मौसम", en: "Bookings open · every season" },
    lead: { hi: "अगला सीज़न,", en: "Next season," },
    accent: { hi: "आपका हरा-भरा बाग़।", en: "your green orchard." },
    line: {
      hi: "एक कॉल या WhatsApp — किस्म, संख्या और जगह बताइए, बाक़ी हम सँभालेंगे।",
      en: "One call or WhatsApp — tell us the variety, count and place; we'll handle the rest.",
    },
    whatsapp: { hi: "WhatsApp पर बात करें", en: "Chat on WhatsApp" },
    // WhatsApp khulte hi pehle se likha sandesh
    waText: {
      hi: "नमस्ते Growth Bioplant, मुझे पौधों का ऑर्डर देना है।",
      en: "Hello Growth Bioplant, I'd like to order saplings.",
    },
    call: { hi: "कॉल करें", en: "Call" },
    info: {
      address: { hi: "पता", en: "Address" },
      directions: { hi: "रास्ता देखें", en: "Get directions" },
      phone: { hi: "फ़ोन", en: "Phone" },
      sale: { hi: "बिक्री", en: "We sell" },
      saleValue: { hi: "थोक एवं खुदरा", en: "Bulk & retail" },
    },
  },
};
