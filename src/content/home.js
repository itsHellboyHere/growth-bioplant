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
};
