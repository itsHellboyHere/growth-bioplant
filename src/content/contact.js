// Contact page — badi photo + glass cards + order form (asli paudhon ka dropdown) → WhatsApp
// Owner: Sunil (photo media-src/owner se). TODO (client se): Sunil ji ki apni ek-do line; nursery ka asli samay (site.js → hours)

export const CONTACT = {
  meta: {
    title: { hi: "संपर्क व ऑर्डर — सैदपुर, बिजनौर", en: "Contact & Order Saplings — Saidpur, Bijnor" },
    description: {
      hi: "पौधों का ऑर्डर — ग्राम सैदपुर, चांदपुर, बिजनौर (UP)। कॉल/WhatsApp 97561 93808, ईमेल growthbioplant@gmail.com। पूरे भारत में डिलीवरी।",
      en: "Order saplings from Village Saidpur, Chandpur, Bijnor (UP). Call/WhatsApp 97561 93808 or email growthbioplant@gmail.com. Delivery across India.",
    },
  },

  // Baayein: nursery ki photo pe
  hero: {
    image: "/images/home/nursery-rows.webp",
    imageAlt: {
      hi: "Growth Bioplant नर्सरी में हरे पौधों की लंबी कतारें, शाम की धूप में",
      en: "Long rows of green saplings at the Growth Bioplant nursery in evening light",
    },
    eyebrow: { hi: "संपर्क · ऑर्डर", en: "Contact · Orders" },
    lead: { hi: "चलिए, आपके खेत", en: "Let's talk about" },
    accent: { hi: "की बात करें", en: "your field" },
    text: {
      hi: "पौधा चुनिए, संख्या बताइए — पर्ची सीधे WhatsApp पर पहुँच जाएगी। रेट और डिलीवरी हम बता देंगे।",
      en: "Pick a plant, tell us how many — the slip lands straight on WhatsApp. We'll share the rate and delivery.",
    },
    cards: {
      call: { hi: "कॉल करें", en: "Call" },
      callSub: { hi: "सीधे नर्सरी से बात", en: "Talk to the nursery" },
      wa: { hi: "WhatsApp", en: "WhatsApp" },
      waSub: { hi: "फ़ोटो और रेट मँगाइए", en: "Ask for photos & rates" },
      visit: { hi: "नर्सरी", en: "Nursery" },
    },
  },

  // Daayein: order form
  form: {
    eyebrow: { hi: "ऑर्डर पर्ची", en: "Order slip" },
    title: { hi: "कौन-से पौधे चाहिए?", en: "Which plants do you need?" },
    sub: { hi: "जो पता हो वो भरिए — बाकी हम फ़ोन पर पूछ लेंगे।", en: "Fill what you know — we'll ask the rest on the phone." },
    plantLabel: { hi: "पौधा", en: "Plant" },
    plantPlaceholder: { hi: "पौधा चुनें", en: "Choose a plant" },
    notSure: { hi: "पक्का नहीं — सलाह चाहिए", en: "Not sure — need advice" },
    notSureSub: { hi: "ज़मीन बताइए, हम सही पौधा सुझाएँगे", en: "Tell us your land, we'll suggest one" },
    harvest: { hi: "कटाई", en: "Harvest" },
    perAcre: { hi: "प्रति एकड़", en: "Per acre" },
    view: { hi: "पूरी जानकारी", en: "Full details" },
    qtyLabel: { hi: "कितने पौधे?", en: "How many saplings?" },
    qtyPlaceholder: { hi: "जैसे — 2000", en: "e.g. 2000" },
    qtyQuick: ["100", "500", "1000", "5000"],
    stateLabel: { hi: "राज्य", en: "State" },
    statePlaceholder: { hi: "राज्य चुनें", en: "Choose state" },
    placeLabel: { hi: "ज़िला / गाँव", en: "District / village" },
    placePlaceholder: { hi: "जैसे — मुरादाबाद", en: "e.g. Moradabad" },
    nameLabel: { hi: "आपका नाम", en: "Your name" },
    namePlaceholder: { hi: "नाम लिखें", en: "Your name" },
    phoneLabel: { hi: "मोबाइल नंबर", en: "Mobile number" },
    phonePlaceholder: { hi: "10 अंकों का नंबर", en: "10-digit number" },
    noteLabel: { hi: "कुछ और? (ज़रूरी नहीं)", en: "Anything else? (optional)" },
    notePlaceholder: { hi: "और पौधे, ज़मीन, कब चाहिए…", en: "More plants, land, when you need it…" },
    send: { hi: "WhatsApp पर पर्ची भेजें", en: "Send slip on WhatsApp" },
    or: { hi: "या कॉल करें", en: "or call" },
    errors: {
      plant: { hi: "पौधा चुनें (या “सलाह चाहिए”)", en: "Pick a plant (or “need advice”)" },
      name: { hi: "नाम लिखें", en: "Enter your name" },
      phone: { hi: "सही 10 अंकों का नंबर लिखें", en: "Enter a valid 10-digit number" },
    },
    privacy: {
      hi: "जानकारी सिर्फ़ WhatsApp मैसेज में जाती है — वेबसाइट कुछ सेव नहीं करती।",
      en: "Your details only go into the WhatsApp message — the website saves nothing.",
    },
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

  owner: {
    // placeholder: true → "नमूना" tag. Asli naam/photo/baat aate hi false karo.
    placeholder: false,
    photo: "/images/owner.webp", // media-src/owner/sunil-portrait-v1.png se (Muse se saaf ki gayi, chehra wahi)
    initials: "S",
    backdrop: "/images/home/sapling-hands.webp",
    kicker: { hi: "मालिक से मिलिए", en: "Meet the owner" },
    name: { hi: "सुनील", en: "Sunil" },
    role: { hi: "संस्थापक, Growth Bioplant", en: "Founder, Growth Bioplant" },
    note: {
      hi: "नर्सरी का हर पौधा सुनील जी की देखरेख में तैयार होता है। बड़ा ऑर्डर हो या दस पौधे — सीधे उन्हीं से बात कीजिए।",
      en: "Every plant at the nursery is raised under Sunil's own care. Ten saplings or a full truck — talk to him directly.",
    },
    since: { hi: "{y} से नर्सरी", en: "Nursery since {y}" },
    call: { hi: "सीधे बात करें", en: "Talk directly" },
    sample: { hi: "नमूना", en: "Sample" },
  },

  delivery: {
    image: "/images/contact/nursery-loading.webp",
    imageAlt: {
      hi: "नर्सरी में ट्रैक्टर-ट्रॉली में पौधे लादे जा रहे हैं",
      en: "Saplings being loaded onto a tractor trolley at the nursery",
    },
    eyebrow: { hi: "डिलीवरी · पता", en: "Delivery · Address" },
    title: { hi: "सैदपुर से — पूरे भारत तक", en: "From Saidpur — to all of India" },
    text: {
      hi: "थोक एवं खुदरा, किसी भी राज्य में। नर्सरी आना हो तो पहले एक कॉल कर लें — हम रास्ता बता देंगे।",
      en: "Bulk and retail, to any state. Coming to the nursery? Call first — we'll guide you.",
    },
    stops: [
      { hi: "ज़िला बिजनौर", en: "Bijnor district" },
      { hi: "तहसील चांदपुर", en: "Chandpur tehsil" },
      { hi: "गाँव सैदपुर", en: "Saidpur village" },
    ],
    hours: { hi: "समय", en: "Hours" },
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
