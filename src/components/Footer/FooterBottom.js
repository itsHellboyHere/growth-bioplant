import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import { FOOTER as T } from "@/content/footer";
import BackToTop from "./BackToTop";
import styles from "./FooterBottom.module.css";

export default function FooterBottom({ lang, year, tone = "light" }) {
  return (
    <div className={`${styles.bottom} ${tone === "dark" ? styles.dark : ""}`}>
      <span>
        © {year} {site.name} · {tr(T.rights, lang)}
      </span>
      <span>
        {tr(T.madeBy, lang)}{" "}
        <a href="https://creatormonk.in" target="_blank" rel="noopener noreferrer" className={styles.credit}>
          CreatorMonk
        </a>
      </span>
      <BackToTop label={tr(T.backToTop, lang)} tone={tone} />
    </div>
  );
}
