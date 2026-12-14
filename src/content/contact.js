// Contact page — "ऑर्डर डेस्क". Saara text { hi, en }.
// TODO (client se lena hai): owner ka naam, photo, unki apni baat; nursery ka asli samay (site.js → hours)

export const CONTACT = {
  meta: {
    title: { hi: "संपर्क करें", en: "Contact" },
    description: {
      hi: "पौधों का ऑर्डर और पूछताछ — Growth Bioplant, सैदपुर, चांदपुर, बिजनौर। थोक एवं खुदरा, पूरे भारत में डिलीवरी।",
      en: "Plant orders and enquiries — Growth Bioplant, Saidpur, Chandpur, Bijnor. Bulk & retail, delivered across India.",
    },
  },

  crumbs: { home: { hi: "होम", en: "Home" }, page: { hi: "संपर्क", en: "Contact" } },

  hero: {
    eyebrow: { hi: "ऑर्डर डेस्क", en: "Order desk" },
    lead: { hi: "बताइए क्या चाहिए —", en: "Tell us what you need —" },
    accent: { hi: "पौधे हम पहुँचाएँगे", en: "we'll bring the plants" },
    text: {
      hi: "नीचे पर्ची भरिए और WhatsApp पर भेज दीजिए — या सीधे कॉल कीजिए। रेट, सही क्लोन और डिलीवरी हम बता देंगे।",
      en: "Fill the slip below and send it on WhatsApp — or just call. We'll share the rate, the right clone and delivery.",
    },
    pills: [
      { hi: "पूरे भारत में डिलीवरी", en: "Delivery across India" },
      { hi: "थोक एवं खुदरा", en: "Bulk & retail" },
    ],
  },

  owner: {
    // placeholder: true → card pe "नमूना" tag dikhta hai. Asli naam/photo/baat aate hi false karo.
    placeholder: true,
    photo: null, // e.g. "/images/owner.webp"
    initials: "GB",
    kicker: { hi: "मालिक से मिलिए", en: "Meet the owner" },
    name: { hi: "मालिक का नाम", en: "Owner's name" },
    role: { hi: "संस्थापक, Growth Bioplant", en: "Founder, Growth Bioplant" },
    note: {
      hi: "यहाँ मालिक की अपनी एक-दो लाइन आएँगी — नर्सरी और पौधों के बारे में।",
      en: "The owner's own one or two lines about the nursery and its plants go here.",
    },
    since: { hi: "{y} से नर्सरी", en: "Nursery since {y}" },
    call: { hi: "सीधे बात करें", en: "Talk directly" },
    sample: { hi: "नमूना", en: "Sample" },
  },

  desk: {
    title: { hi: "ऑर्डर पर्ची भरिए", en: "Fill your order slip" },
    sub: {
      hi: "जो पता हो वो चुनिए — बाकी हम फ़ोन पर पूछ लेंगे।",
      en: "Pick what you know — we'll ask the rest on the phone.",
    },
    plantLabel: { hi: "कौन-सा पौधा?", en: "Which plant?" },
    plantHint: { hi: "एक से ज़्यादा चुन सकते हैं", en: "Pick one or more" },
    plants: [
      { id: "p23", label: { hi: "यूकेलिप्टस P23", en: "Eucalyptus P23" } },
      { id: "288", label: { hi: "यूकेलिप्टस 288", en: "Eucalyptus 288" } },
      { id: "405", label: { hi: "यूकेलिप्टस 405", en: "Eucalyptus 405" } },
      { id: "413", label: { hi: "यूकेलिप्टस 413", en: "Eucalyptus 413" } },
      { id: "fruit", label: { hi: "फल के पौधे", en: "Fruit plants" } },
      { id: "forest", label: { hi: "वानिकी पौधे", en: "Forestry plants" } },
    ],
    qtyLabel: { hi: "कितने पौधे?", en: "How many?" },
    qty: [
      { id: "s", label: { hi: "100 तक", en: "Up to 100" } },
      { id: "m", label: { hi: "100–1,000", en: "100–1,000" } },
      { id: "l", label: { hi: "1,000–10,000", en: "1,000–10,000" } },
      { id: "xl", label: { hi: "10,000+", en: "10,000+" } },
    ],
    stateLabel: { hi: "किस राज्य में?", en: "Which state?" },
    statePlaceholder: { hi: "राज्य चुनें", en: "Choose state" },
    placeLabel: { hi: "ज़िला / गाँव", en: "District / village" },
    placePlaceholder: { hi: "जैसे — मुरादाबाद", en: "e.g. Moradabad" },
    nameLabel: { hi: "आपका नाम", en: "Your name" },
    namePlaceholder: { hi: "नाम लिखें", en: "Your name" },
    phoneLabel: { hi: "मोबाइल नंबर", en: "Mobile number" },
    phonePlaceholder: { hi: "10 अंकों का नंबर", en: "10-digit number" },
    noteLabel: { hi: "कुछ और? (ज़रूरी नहीं)", en: "Anything else? (optional)" },
    notePlaceholder: { hi: "ज़मीन, पानी, कब चाहिए…", en: "Land, water, when you need it…" },
    send: { hi: "WhatsApp पर पर्ची भेजें", en: "Send slip on WhatsApp" },
    or: { hi: "या सीधे कॉल करें", en: "or call directly" },
    errors: {
      plant: { hi: "कम से कम एक पौधा चुनें", en: "Pick at least one plant" },
      qty: { hi: "संख्या चुनें", en: "Pick a quantity" },
      name: { hi: "नाम लिखें", en: "Enter your name" },
      phone: { hi: "सही 10 अंकों का नंबर लिखें", en: "Enter a valid 10-digit number" },
    },
    privacy: {
      hi: "आपकी जानकारी सिर्फ़ WhatsApp मैसेज में जाती है — वेबसाइट कुछ सेव नहीं करती।",
      en: "Your details only go into the WhatsApp message — the website saves nothing.",
    },
  },

  // Baayein wali "पर्ची" (live preview)
  slip: {
    brand: { hi: "ऑर्डर पर्ची", en: "Order slip" },
    from: { hi: "सैदपुर, बिजनौर", en: "Saidpur, Bijnor" },
    to: { hi: "आपका खेत", en: "Your field" },
    rows: {
      plant: { hi: "पौधा", en: "Plant" },
      qty: { hi: "संख्या", en: "Quantity" },
      place: { hi: "जगह", en: "Place" },
      name: { hi: "नाम", en: "Name" },
      phone: { hi: "फ़ोन", en: "Phone" },
    },
    empty: { hi: "—", en: "—" },
    stamp: { hi: "पूरे भारत में", en: "All India" },
    foot: { hi: "थोक एवं खुदरा · Growth Bioplant", en: "Bulk & retail · Growth Bioplant" },
  },

  // WhatsApp message ke shabd
  wa: {
    hello: { hi: "नमस्ते Growth Bioplant, मुझे पौधे चाहिए:", en: "Hello Growth Bioplant, I need plants:" },
    plant: { hi: "पौधा", en: "Plant" },
    qty: { hi: "संख्या", en: "Quantity" },
    place: { hi: "जगह", en: "Place" },
    name: { hi: "नाम", en: "Name" },
    phone: { hi: "फ़ोन", en: "Phone" },
    note: { hi: "नोट", en: "Note" },
    end: { hi: "कृपया रेट और डिलीवरी बताइए।", en: "Please share the rate and delivery." },
  },

  info: {
    title: { hi: "हम तक पहुँचने के रास्ते", en: "Ways to reach us" },
    phone: { hi: "फ़ोन", en: "Phone" },
    phoneSub: { hi: "कॉल करें", en: "Tap to call" },
    whatsapp: { hi: "WhatsApp", en: "WhatsApp" },
    whatsappSub: { hi: "मैसेज भेजें", en: "Send a message" },
    address: { hi: "पता", en: "Address" },
    hours: { hi: "समय", en: "Hours" },
    sale: { hi: "बिक्री", en: "We sell" },
    saleText: { hi: "थोक एवं खुदरा — पूरे भारत में", en: "Bulk & retail — across India" },
  },

  route: {
    eyebrow: { hi: "नर्सरी कहाँ है", en: "Where we are" },
    title: { hi: "बिजनौर से सैदपुर तक", en: "Bijnor to Saidpur" },
    text: {
      hi: "नर्सरी ज़िला बिजनौर की चांदपुर तहसील के गाँव सैदपुर में है। आने से पहले एक कॉल कर लें — हम रास्ता बता देंगे।",
      en: "The nursery is in Saidpur village, Chandpur tehsil, Bijnor district. Give us a call before you come — we'll guide you.",
    },
    stops: [
      { hi: "ज़िला बिजनौर", en: "Bijnor district" },
      { hi: "तहसील चांदपुर", en: "Chandpur tehsil" },
      { hi: "गाँव सैदपुर", en: "Saidpur village" },
    ],
    pin: { hi: "Growth Bioplant", en: "Growth Bioplant" },
    note: { hi: "समझाने के लिए चित्र — पैमाने पर नहीं", en: "Illustration only — not to scale" },
    call: { hi: "रास्ता पूछें", en: "Ask the way" },
  },

  faq: {
    eyebrow: { hi: "सवाल-जवाब", en: "FAQ" },
    title: { hi: "ऑर्डर से पहले अक्सर पूछे जाने वाले सवाल", en: "Questions before you order" },
    items: [
      {
        q: { hi: "कम से कम कितने पौधे लेने होंगे?", en: "Is there a minimum order?" },
        a: {
          hi: "थोक भी देते हैं और खुदरा भी। कितने चाहिए बताइए — उसी हिसाब से रेट बता देंगे।",
          en: "We sell both bulk and retail. Tell us how many — we'll quote for that quantity.",
        },
      },
      {
        q: { hi: "क्या पहले से बुकिंग करनी होती है?", en: "Do I need to book in advance?" },
        a: {
          hi: "बड़े ऑर्डर के लिए पहले बता देना अच्छा रहता है, ताकि पौधे आपकी तारीख़ पर तैयार रहें।",
          en: "For large orders it helps to tell us early, so the plants are ready on your date.",
        },
      },
      {
        q: { hi: "डिलीवरी कहाँ तक और कितने दिन में?", en: "Where do you deliver, and how soon?" },
        a: {
          hi: "पूरे भारत में — किसी भी राज्य में। दिन दूरी और मात्रा पर निर्भर हैं; ऑर्डर पक्का होते ही बता देते हैं।",
          en: "Anywhere in India. Timing depends on distance and quantity; we confirm it when the order is fixed.",
        },
      },
      {
        q: { hi: "भुगतान कैसे होता है?", en: "How do I pay?" },
        a: {
          hi: "भुगतान का तरीका ऑर्डर पक्का करते समय फ़ोन या WhatsApp पर तय होता है।",
          en: "Payment is agreed on the phone or WhatsApp when the order is confirmed.",
        },
      },
      {
        q: { hi: "कौन-सा क्लोन मेरे खेत के लिए सही है?", en: "Which clone suits my land?" },
        a: {
          hi: "अपनी ज़मीन, पानी और ज़रूरत बताइए — हम मुफ़्त में सही पौधा सुझा देंगे।",
          en: "Tell us your land, water and goal — we'll suggest the right plant, free.",
        },
      },
    ],
  },

  // Rajya — form ke dropdown ke liye
  states: [
    ["उत्तर प्रदेश", "Uttar Pradesh"],
    ["उत्तराखंड", "Uttarakhand"],
    ["हरियाणा", "Haryana"],
    ["पंजाब", "Punjab"],
    ["दिल्ली", "Delhi"],
    ["राजस्थान", "Rajasthan"],
    ["मध्य प्रदेश", "Madhya Pradesh"],
    ["बिहार", "Bihar"],
    ["झारखंड", "Jharkhand"],
    ["पश्चिम बंगाल", "West Bengal"],
    ["ओडिशा", "Odisha"],
    ["छत्तीसगढ़", "Chhattisgarh"],
    ["गुजरात", "Gujarat"],
    ["महाराष्ट्र", "Maharashtra"],
    ["हिमाचल प्रदेश", "Himachal Pradesh"],
    ["जम्मू और कश्मीर", "Jammu & Kashmir"],
    ["लद्दाख", "Ladakh"],
    ["चंडीगढ़", "Chandigarh"],
    ["असम", "Assam"],
    ["अरुणाचल प्रदेश", "Arunachal Pradesh"],
    ["मणिपुर", "Manipur"],
    ["मेघालय", "Meghalaya"],
    ["मिज़ोरम", "Mizoram"],
    ["नागालैंड", "Nagaland"],
    ["सिक्किम", "Sikkim"],
    ["त्रिपुरा", "Tripura"],
    ["आंध्र प्रदेश", "Andhra Pradesh"],
    ["तेलंगाना", "Telangana"],
    ["कर्नाटक", "Karnataka"],
    ["तमिलनाडु", "Tamil Nadu"],
    ["केरल", "Kerala"],
    ["गोवा", "Goa"],
    ["पुडुचेरी", "Puducherry"],
    ["अंडमान और निकोबार", "Andaman & Nicobar"],
    ["दादरा नगर हवेली और दमन दीव", "Dadra Nagar Haveli & Daman Diu"],
    ["लक्षद्वीप", "Lakshadweep"],
  ],
};
