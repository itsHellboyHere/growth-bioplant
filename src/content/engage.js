// Har page par: neeche-daayein WhatsApp button + pehli baar aane walon ke liye "नमस्ते" card
export const ENGAGE = {
  fab: {
    label: { hi: "WhatsApp पर पूछें", en: "Ask on WhatsApp" },
    aria: { hi: "WhatsApp पर Growth Bioplant से बात करें", en: "Chat with Growth Bioplant on WhatsApp" },
    // {page} = jis page se aaye (paudhe ka naam ya page ka naam)
    message: {
      hi: "नमस्ते Growth Bioplant, मैं वेबसाइट ({page}) से लिख रहा/रही हूँ। मुझे पौधों के रेट और डिलीवरी की जानकारी चाहिए।",
      en: "Hello Growth Bioplant, I'm writing from your website ({page}). I'd like the rate and delivery details for saplings.",
    },
    pages: {
      "/": { hi: "होम", en: "Home" },
      "/plants": { hi: "पौधे", en: "Plants" },
      "/how-we-grow": { hi: "कैसे उगाते हैं", en: "How we grow" },
      "/gallery": { hi: "गैलरी", en: "Gallery" },
      "/contact": { hi: "संपर्क", en: "Contact" },
    },
  },

  welcome: {
    image: "/images/gallery/g03-rows.webp",
    kicker: { hi: "नमस्ते", en: "Namaste" },
    title: { hi: "पहली बार आए हैं?", en: "New here?" },
    text: {
      hi: "बताइए कौन-से पौधे चाहिए — हम WhatsApp पर रेट और डिलीवरी बता देंगे।",
      en: "Tell us what you need — we'll share the rate and delivery on WhatsApp.",
    },
    choices: [
      { id: "euc", label: { hi: "क्लोनल यूकेलिप्टस", en: "Clonal eucalyptus" } },
      { id: "fruit", label: { hi: "फलदार पौधे", en: "Fruit plants" } },
      { id: "timber", label: { hi: "वन / इमारती पौधे", en: "Timber plants" } },
      { id: "advice", label: { hi: "सलाह चाहिए", en: "Need advice" } },
    ],
    // {choice} = upar se chuna hua
    message: {
      hi: "नमस्ते Growth Bioplant, मुझे {choice} के बारे में जानकारी चाहिए — रेट और डिलीवरी बताइए।",
      en: "Hello Growth Bioplant, I'd like details about {choice} — please share the rate and delivery.",
    },
    browse: { hi: "सभी पौधे देखें", en: "See all plants" },
    later: { hi: "बाद में", en: "Later" },
    close: { hi: "बंद करें", en: "Close" },
  },
};
