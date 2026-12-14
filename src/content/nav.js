// Navbar ke links — { hi, en }. Naya page add karna ho to bas yahan ek line jodo.
export const NAV_ITEMS = [
  { href: "/", label: { hi: "होम", en: "Home" } },
  { href: "/plants", label: { hi: "पौधे", en: "Plants" } },
  { href: "/how-we-grow", label: { hi: "कैसे उगाते हैं", en: "How we grow" } },
  { href: "/about", label: { hi: "हमारे बारे में", en: "About" } },
  { href: "/gallery", label: { hi: "गैलरी", en: "Gallery" } },
  { href: "/contact", label: { hi: "संपर्क", en: "Contact" } },
];

// Navbar ka call button — number site.js se aata hai
export const NAV_CALL = { hi: "कॉल करें", en: "Call us" };

export const NAV_TEXT = {
  open: { hi: "मेन्यू खोलें", en: "Open menu" },
  close: { hi: "मेन्यू बंद करें", en: "Close menu" },
  main: { hi: "मुख्य मेन्यू", en: "Main navigation" },
  home: { hi: "होम पेज", en: "Home page" },
  est: { hi: "स्थापित", en: "Est." },
  callAria: { hi: "Growth Bioplant को कॉल करें", en: "Call Growth Bioplant" },
};

// "/plants/rose" pe "Plants" active rahe; "/" sirf home pe
export function isActive(path, href) {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}
