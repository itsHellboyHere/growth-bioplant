// Gallery page — "नर्सरी की फ़ाइलें": har file ek khaki file hai jisme 4 photos.
// Photos: public/images/gallery/ (Muse se bani; source PNG media-src/gallery/ mein).
// Asli nursery ki photos mile to bas "image" badal dena — baaki sab wahi chalega.

const G = "/images/gallery/";

export const GALLERY = {
  meta: {
    title: { hi: "नर्सरी गैलरी — यूकेलिप्टस व फलदार पौधे", en: "Nursery Gallery — Eucalyptus & Fruit Saplings" },
    description: {
      hi: "Growth Bioplant नर्सरी की झलक — क्लोनल यूकेलिप्टस, फलदार पौधे और खेत तक का सफ़र।",
      en: "Inside Growth Bioplant — clonal eucalyptus, fruit plants and the road to your field.",
    },
  },

  intro: {
    eyebrow: { hi: "गैलरी", en: "Gallery" },
    lead: { hi: "नर्सरी की", en: "The nursery," },
    accent: { hi: "फ़ाइलें खोलिए", en: "one file at a time" },
    text: {
      hi: "हर फ़ाइल में नर्सरी का एक हिस्सा है। फ़ाइल पर क्लिक कीजिए — चिमटी हटेगी, कवर खुलेगा और तस्वीरें मेज़ पर फैल जाएँगी।",
      en: "Each file holds one part of the nursery. Click a file — the peg comes off, the cover opens and the photos spread across the table.",
    },
    jump: { hi: "सीधे जाएँ", en: "Jump to" },
  },

  ui: {
    noLabel: { hi: "फ़ाइल सं.", en: "File No." },
    open: { hi: "फ़ाइल खोलें", en: "Open file" },
    close: { hi: "फ़ाइल बंद करें", en: "Close file" },
    footer: { hi: "सावधानी से रखें", en: "Handle with care" },
    stamp: { hi: "पौध रजिस्टर", en: "PLANT REGISTER" },
    stampSub: { hi: "सैदपुर · बिजनौर", en: "SAIDPUR · BIJNOR" },
  },

  files: [
    {
      id: "eucalyptus",
      no: "01",
      tag: "P23",
      title: { hi: "क्लोनल यूकेलिप्टस", en: "Clonal eucalyptus" },
      subtitle: { hi: "कटिंग से तैयार पौधे तक", en: "From cutting to ready sapling" },
      line: { hi: "P23 · 288 · 405 · 413", en: "P23 · 288 · 405 · 413" },
      sheets: [
        {
          image: G + "g01-cuttings.webp",
          code: { hi: "01", en: "01" },
          title: { hi: "कटिंग लगाना", en: "Setting cuttings" },
          detail: { hi: "रूट-ट्रेनर ट्रे में", en: "Into root-trainer trays" },
          alt: {
            hi: "हाथों से यूकेलिप्टस की कटिंग ट्रे में लगाई जा रही हैं",
            en: "Hands setting eucalyptus cuttings into a tray",
          },
        },
        {
          image: G + "g02-mist.webp",
          code: { hi: "02", en: "02" },
          title: { hi: "मिस्ट चैंबर", en: "Mist chamber" },
          detail: { hi: "जड़ें यहीं बनती हैं", en: "Where the roots form" },
          alt: {
            hi: "पॉलीहाउस में ट्रे की कतारें और बारीक फुहार",
            en: "Rows of trays under a fine mist in a polyhouse",
          },
        },
        {
          image: G + "g03-rows.webp",
          code: { hi: "03", en: "03" },
          title: { hi: "धूप में सख़्त", en: "Hardening in the sun" },
          detail: { hi: "लोहे की जाली वाले बेंच", en: "On raised mesh benches" },
          alt: {
            hi: "जाली वाले बेंच पर ट्रे में यूकेलिप्टस के पौधे, खुला खेत",
            en: "Eucalyptus saplings in trays on mesh benches in an open field",
          },
        },
        {
          image: G + "g04-ready.webp",
          code: { hi: "04", en: "04" },
          title: { hi: "रोपाई को तैयार", en: "Ready to plant" },
          detail: { hi: "ट्रे से सीधे खेत तक", en: "Tray to field" },
          alt: {
            hi: "नर्सरी कर्मचारी के हाथ में तैयार पौधों की ट्रे",
            en: "A nursery worker holding a tray of ready saplings",
          },
        },
      ],
    },
    {
      id: "fruit",
      no: "02",
      tag: "अमरूद",
      title: { hi: "फलदार पौधे", en: "Fruit plants" },
      subtitle: { hi: "ग्राफ़्टेड, पॉली बैग में", en: "Grafted, in poly bags" },
      line: { hi: "अमरूद · ऐप्पल बेर · आम", en: "Guava · Apple ber · Mango" },
      sheets: [
        {
          image: G + "g05-guava.webp",
          code: { hi: "05", en: "05" },
          title: { hi: "ताइवान पिंक अमरूद", en: "Taiwan pink guava" },
          detail: { hi: "शेड-नेट के नीचे कतारें", en: "Rows under shade net" },
          alt: {
            hi: "शेड-नेट के नीचे पॉली बैग में अमरूद के पौधों की कतारें",
            en: "Rows of guava saplings in poly bags under shade net",
          },
        },
        {
          image: G + "g06-guava-fruit.webp",
          code: { hi: "06", en: "06" },
          title: { hi: "गुलाबी गूदा", en: "Pink inside" },
          detail: { hi: "ताइवान पिंक का फल", en: "The Taiwan pink fruit" },
          alt: {
            hi: "लकड़ी के क्रेट पर कटा हुआ गुलाबी अमरूद",
            en: "A cut pink guava on a wooden crate",
          },
        },
        {
          image: G + "g07-ber.webp",
          code: { hi: "07", en: "07" },
          title: { hi: "ऐप्पल बेर", en: "Apple ber" },
          detail: { hi: "पौधे पर ही फल", en: "Fruiting on the sapling" },
          alt: {
            hi: "पॉली बैग में ऐप्पल बेर के पौधे, छोटे बेर लगे हुए",
            en: "Apple ber saplings in poly bags with small fruit",
          },
        },
        {
          image: G + "g08-mango.webp",
          code: { hi: "08", en: "08" },
          title: { hi: "ग्राफ़्टेड आम", en: "Grafted mango" },
          detail: { hi: "ग्राफ़्ट का जोड़ साफ़", en: "Clean graft union" },
          alt: {
            hi: "नर्सरी बेड पर ग्राफ़्टेड आम के पौधे",
            en: "Grafted mango saplings on a nursery bed",
          },
        },
      ],
    },
    {
      id: "field",
      no: "03",
      tag: "खेत",
      title: { hi: "नर्सरी से खेत तक", en: "Nursery to field" },
      subtitle: { hi: "लोग, लदान और बढ़ते पेड़", en: "People, loading and growing trees" },
      line: { hi: "पूरे भारत में डिलीवरी", en: "Delivery across India" },
      sheets: [
        {
          image: G + "g11-sunil.webp",
          code: { hi: "09", en: "09" },
          title: { hi: "सुनील जी", en: "Sunil" },
          detail: { hi: "संस्थापक, नर्सरी पर", en: "Founder, at the nursery" },
          alt: {
            hi: "नर्सरी में खड़े Growth Bioplant के संस्थापक सुनील",
            en: "Sunil, founder of Growth Bioplant, at the nursery",
          },
        },
        {
          image: G + "g09-loading.webp",
          code: { hi: "10", en: "10" },
          title: { hi: "सुबह का लदान", en: "Morning loading" },
          detail: { hi: "ट्रैक्टर-ट्रॉली में ट्रे", en: "Trays onto the trolley" },
          alt: {
            hi: "नर्सरी पर ट्रैक्टर-ट्रॉली में पौधों की ट्रे लादी जा रही हैं",
            en: "Trays of saplings being loaded onto a tractor trolley",
          },
        },
        {
          image: "/images/home/nursery-rows.webp",
          code: { hi: "11", en: "11" },
          title: { hi: "नर्सरी की कतारें", en: "Nursery rows" },
          detail: { hi: "सैदपुर, बिजनौर", en: "Saidpur, Bijnor" },
          alt: {
            hi: "नर्सरी में पौधों की लंबी कतारें",
            en: "Long rows of saplings at the nursery",
          },
        },
        {
          image: G + "g10-farmer.webp",
          code: { hi: "12", en: "12" },
          title: { hi: "किसान के खेत में", en: "In a farmer's field" },
          detail: { hi: "यूकेलिप्टस का मज़बूत तना", en: "A sturdy eucalyptus trunk" },
          alt: {
            hi: "खेत में यूकेलिप्टस के पेड़ के पास खड़े बुज़ुर्ग किसान",
            en: "An elderly farmer standing by a eucalyptus tree in his field",
          },
        },
      ],
    },
  ],

  help: {
    title: { hi: "इनमें से कौन-से पौधे चाहिए?", en: "Which of these do you need?" },
    text: {
      hi: "पौधा, मात्रा और जगह बताइए — रेट और डिलीवरी हम बता देंगे।",
      en: "Tell us the plant, quantity and place — we'll share the rate and delivery.",
    },
    call: { hi: "कॉल करें", en: "Call" },
    whatsapp: { hi: "WhatsApp पर पूछें", en: "Ask on WhatsApp" },
    waText: {
      hi: "नमस्ते Growth Bioplant, मैंने गैलरी देखी। मुझे पौधे चाहिए — कृपया रेट और डिलीवरी बताइए।",
      en: "Hello Growth Bioplant, I saw your gallery. I need saplings — please share the rate and delivery.",
    },
  },
};
