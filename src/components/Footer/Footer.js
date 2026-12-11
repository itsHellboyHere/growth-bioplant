import Image from "next/image";
import Link from "next/link";
import { localize, tr } from "@/i18n/config";
import { site } from "@/lib/site";
import { FOOTER as T } from "@/content/footer";
import { NAV_ITEMS } from "@/content/nav";
import { HOME } from "@/content/home";
import CallButton from "@/components/CallButton/CallButton";
import FooterHills from "./FooterHills";
import FooterColumn from "./FooterColumn";
import SocialIcon from "./SocialIcon";
import WhatsAppIcon from "./WhatsAppIcon";
import styles from "./Footer.module.css";

// Footer: bada CTA → scroll pe uthti pahadiyan → mitti wali zameen pe links → bada wordmark
// "use cache": saal build time pe fix (cacheComponents mein new Date() seedha allowed nahi)
export default async function Footer({ lang }) {
  "use cache";

  const year = new Date().getFullYear();
  const { contact, social } = site;

  return (
    <footer className={styles.footer}>
      {/* ---------- CTA ---------- */}
      <div className={styles.cta}>
        <p className={styles.eyebrow}>{tr(T.cta.eyebrow, lang)}</p>
        <h2 className={styles.title}>
          {tr(T.cta.titleLead, lang)} <span className={styles.accent}>{tr(T.cta.titleAccent, lang)}</span>
        </h2>
        <p className={styles.text}>{tr(T.cta.text, lang)}</p>
        <div className={styles.actions}>
          <CallButton lang={lang} label={tr(T.cta.call, lang)} />
          <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
            <WhatsAppIcon className={styles.waIcon} />
            <span className={styles.label}>{tr(T.cta.whatsapp, lang)}</span>
          </a>
        </div>
      </div>

      {/* ---------- Pahadiyan ---------- */}
      <FooterHills />

      {/* ---------- Zameen: links ---------- */}
      <div className={styles.ground}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href={localize(lang, "/")} className={styles.brand} aria-label={site.name}>
              <Image src="/brand/mark.png" alt="" width={154} height={160} className={styles.mark} />
              <span className={styles.word} aria-hidden="true">
                <span>Growth</span>
                <span className={styles.wordAccent}>Bioplant</span>
              </span>
            </Link>
            <p className={styles.about}>{tr(T.about, lang)}</p>
            <div className={styles.social}>
              <span className={styles.socialLabel}>{tr(T.social, lang)}</span>
              <div className={styles.socialIcons}>
                {["instagram", "facebook", "youtube"].map((name) => (
                  <a key={name} href={social[name]} target="_blank" rel="noopener noreferrer" aria-label={name} className={styles.socialLink}>
                    <SocialIcon name={name} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <FooterColumn title={tr(T.columns.pages, lang)}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={localize(lang, item.href)} className={styles.link}>
                  {tr(item.label, lang)}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title={tr(T.columns.plants, lang)}>
            {HOME.featured.items.map((item) => (
              <li key={item.slug}>
                <Link href={localize(lang, item.href)} className={styles.link}>
                  {tr(item.name, lang)}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title={tr(T.columns.contact, lang)}>
            <li>
              <span className={styles.meta}>{tr(T.contactLabels.phone, lang)}</span>
              <a href={contact.phoneHref} className={styles.link}>
                {contact.phone}
              </a>
            </li>
            <li>
              <span className={styles.meta}>{tr(T.contactLabels.whatsapp, lang)}</span>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.link}>
                {contact.phone}
              </a>
            </li>
            <li>
              <span className={styles.meta}>{tr(T.contactLabels.address, lang)}</span>
              <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className={styles.link}>
                {tr(contact.address, lang)}
              </a>
            </li>
            <li>
              <span className={styles.meta}>{tr(T.contactLabels.hours, lang)}</span>
              <span className={styles.plain}>{tr(contact.hours, lang)}</span>
            </li>
          </FooterColumn>
        </div>

        {/* ---------- Bada wordmark ---------- */}
        {/* SVG text + textLength: har screen pe bilkul poori chaudai, kabhi nahi katta */}
        <svg className={styles.wordmark} viewBox="0 0 1000 118" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="gb-wordmark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbf6ee" stopOpacity="0.24" />
              <stop offset="95%" stopColor="#fbf6ee" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#gb-wordmark)">
            GROWTH BIOPLANT
          </text>
        </svg>

        <div className={styles.bottom}>
          <span>
            © {year} {site.name} · {tr(T.rights, lang)}
          </span>
          <span>
            {tr(T.madeBy, lang)}{" "}
            <a href="https://creatormonk.in" target="_blank" rel="noopener noreferrer" className={styles.credit}>
              CreatorMonk
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
