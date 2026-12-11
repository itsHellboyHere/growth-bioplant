import Image from "next/image";
import Link from "next/link";
import { localize, tr } from "@/i18n/config";
import { site } from "@/lib/site";
import { FOOTER as T } from "@/content/footer";
import { NAV_ITEMS } from "@/content/nav";
import { HOME } from "@/content/home";
import SocialIcon from "./SocialIcon";
import styles from "./FooterLinks.module.css";

// Halka sand panel: brand + about + social | Pages | Plants | Contact
export default function FooterLinks({ lang, tone = "light" }) {
  const { contact, social } = site;
  return (
    <div className={`${styles.links} ${tone === "dark" ? styles.dark : ""}`}>
      <div className={styles.brandCol}>
        <Link href={localize(lang, "/")} className={styles.brand} aria-label={site.name}>
          <Image src="/brand/mark.png" alt="" width={154} height={160} className={styles.mark} />
          <span className={styles.word} aria-hidden="true">
            <span>Growth</span>
            <span className={styles.wordAccent}>Bioplant</span>
          </span>
        </Link>
        <p className={styles.about}>{tr(T.about, lang)}</p>
        <div className={styles.socialIcons} aria-label={tr(T.social, lang)}>
          {["instagram", "facebook", "youtube"].map((name) => (
            <a key={name} href={social[name]} target="_blank" rel="noopener noreferrer" aria-label={name} className={styles.socialLink}>
              <SocialIcon name={name} />
            </a>
          ))}
        </div>
      </div>

      <nav className={styles.col} aria-label={tr(T.columns.pages, lang)}>
        <p className={styles.colTitle}>{tr(T.columns.pages, lang)}</p>
        <ul className={styles.list}>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link href={localize(lang, item.href)} className={styles.link}>
                {tr(item.label, lang)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav className={styles.col} aria-label={tr(T.columns.plants, lang)}>
        <p className={styles.colTitle}>{tr(T.columns.plants, lang)}</p>
        <ul className={styles.list}>
          {HOME.featured.items.map((item) => (
            <li key={item.slug}>
              <Link href={localize(lang, item.href)} className={styles.link}>
                {tr(item.name, lang)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className={`${styles.col} ${styles.contactCol}`}>
        <p className={styles.colTitle}>{tr(T.columns.contact, lang)}</p>
        <ul className={styles.list}>
          <li>
            <a href={contact.phoneHref} className={styles.bigLink}>
              {contact.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className={styles.link}>
              {contact.email}
            </a>
          </li>
          <li className={styles.muted}>{tr(contact.address, lang)}</li>
        </ul>
      </div>
    </div>
  );
}
