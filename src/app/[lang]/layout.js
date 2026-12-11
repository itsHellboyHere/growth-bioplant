import { notFound } from "next/navigation";
import { Fraunces, Geist, Anek_Devanagari, Rozha_One, Yatra_One } from "next/font/google";
import "../globals.css";
import { LOCALES, hasLocale, tr } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { HOME } from "@/content/home";
import { site } from "@/lib/site";
import Backdrop from "@/components/Backdrop/Backdrop";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

/* ---------- Fonts ----------
   English: Fraunces (organic serif headings, italic accent) + Geist (text, buttons)
   Hindi:   Rozha One (headings) + Yatra One (accent line) + Anek Devanagari (text, buttons)
   <html lang> se globals.css sahi font chunta hai */
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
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

const rozha = Rozha_One({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-rozha",
  display: "swap",
});

const yatra = Yatra_One({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-yatra",
  display: "swap",
});

const fontVariables = [fraunces, geist, anek, rozha, yatra].map((f) => f.variable).join(" ");

/* Dono languages build time pe hi ban jaati hain (fast + SEO) */
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const base = pageMetadata(lang, "/", {
    title: HOME.meta.title,
    description: site.description,
  });
  return {
    metadataBase: new URL(site.url),
    applicationName: site.name,
    ...base,
    title: {
      default: tr(HOME.meta.title, lang),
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
      <body>
        <Backdrop />
        <Navbar lang={lang} />
        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}
