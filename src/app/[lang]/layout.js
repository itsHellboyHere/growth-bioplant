import { notFound } from "next/navigation";
import { Instrument_Serif, Geist, Anek_Devanagari } from "next/font/google";
import "../globals.css";
import { LOCALES, hasLocale, tr } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { COMING_SOON } from "@/content/comingSoon";
import { site } from "@/lib/site";

/* ---------- Fonts ----------
   English: Instrument Serif (headings, italic accent) + Geist (text, buttons)
   Hindi:   Anek Devanagari (headings + text)
   <html lang> se globals.css sahi font chunta hai */
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const anek = Anek_Devanagari({
  subsets: ["devanagari", "latin"],
  variable: "--font-anek",
  display: "swap",
});

const fontVariables = [instrument, geist, anek].map((f) => f.variable).join(" ");

/* Dono languages build time pe hi ban jaati hain (fast + SEO) */
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const base = pageMetadata(lang, "/", {
    title: COMING_SOON.meta.title,
    description: site.description,
  });
  return {
    metadataBase: new URL(site.url),
    applicationName: site.name,
    ...base,
    title: {
      default: tr(COMING_SOON.meta.title, lang),
      template: `%s · ${site.name}`,
    },
  };
}

export const viewport = {
  themeColor: site.colors.background,
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
