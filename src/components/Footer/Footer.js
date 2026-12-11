import FooterCompact from "./FooterCompact";

// Footer: gehra rounded-top panel — CTA patti → links → bada wordmark → bottom bar
export default async function Footer({ lang }) {
  "use cache"; // saal build time pe fix (cacheComponents mein new Date() seedha allowed nahi)
  return <FooterCompact lang={lang} year={new Date().getFullYear()} />;
}
