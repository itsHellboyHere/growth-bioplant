import { FOOTER as T } from "@/content/footer";
import FooterCta from "./FooterCta";
import FooterTicker from "./FooterTicker";
import FooterLinks from "./FooterLinks";
import FooterBottom from "./FooterBottom";
import FooterCompact from "./FooterCompact";
import styles from "./Footer.module.css";

// Do design — content/footer.js mein `variant` se chunna:
//  "photo"   → floating card: photo pe CTA + visit card → ticker → links
//  "compact" → gehra rounded-top panel: CTA patti → links → bada wordmark
export default async function Footer({ lang }) {
  "use cache"; // saal build time pe fix (cacheComponents mein new Date() seedha allowed nahi)
  const year = new Date().getFullYear();

  if (T.variant === "compact") return <FooterCompact lang={lang} year={year} />;

  return (
    <footer className={styles.footer}>
      <div className={styles.card}>
        <FooterCta lang={lang} />
        <FooterTicker lang={lang} />
        <FooterLinks lang={lang} />
        <FooterBottom lang={lang} year={year} />
      </div>
    </footer>
  );
}
