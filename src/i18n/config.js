// =========================================================
// Language setup — ek hi jagah
// Hindi = default, URL mein koi prefix nahi:  /
// English = /en prefix:                         /en
// (Andar se Hindi pages /hi/... pe bante hain — proxy.js chupke se rewrite karta hai)
// =========================================================

export const LOCALES = ["hi", "en"];
export const DEFAULT_LOCALE = "hi";

export const LOCALE_LABELS = {
  hi: { short: "हिं", name: "हिन्दी" },
  en: { short: "EN", name: "English" },
};

export function hasLocale(value) {
  return LOCALES.includes(value);
}

// Data mein text { hi: "...", en: "..." } likha hota hai — yahan se sahi wala nikalta hai.
// English na likha ho to Hindi dikhegi (site kabhi khaali nahi dikhegi).
export function tr(value, lang) {
  if (value && typeof value === "object" && !Array.isArray(value) && "hi" in value) {
    return value[lang] ?? value[DEFAULT_LOCALE];
  }
  return value;
}

// "/plants" → Hindi: "/plants" · English: "/en/plants"
export function localize(lang, href = "/") {
  if (typeof href !== "string" || !href.startsWith("/")) return href;
  const clean = stripLocale(href).path;
  if (lang === DEFAULT_LOCALE) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

// "/en/plants" → { lang: "en", path: "/plants" }
export function stripLocale(pathname = "/") {
  const match = pathname.match(/^\/(hi|en)(?=\/|\?|#|$)/);
  if (!match) return { lang: DEFAULT_LOCALE, path: pathname || "/" };
  const rest = pathname.slice(match[0].length);
  return { lang: match[1], path: rest.startsWith("/") ? rest : `/${rest}` };
}
