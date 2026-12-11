import FooterCta from "./FooterCta";
import FooterTicker from "./FooterTicker";
import FooterLinks from "./FooterLinks";
import FooterBottom from "./FooterBottom";
import styles from "./Footer.module.css";

// Footer = ek floating card: photo pe CTA + visit card → chalti patti → links → bottom bar
export default async function Footer({ lang }) {
  "use cache"; // saal build time pe fix (cacheComponents mein new Date() seedha allowed nahi)

  return (
    <footer className={styles.footer}>
      <div className={styles.card}>
        <FooterCta lang={lang} />
        <FooterTicker lang={lang} />
        <FooterLinks lang={lang} />
        <FooterBottom lang={lang} year={new Date().getFullYear()} />
      </div>
    </footer>
  );
}
