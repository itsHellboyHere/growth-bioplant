import Link from "next/link";
import { tr, localize } from "@/i18n/config";
import Icon from "../Icon";
import styles from "./SoilPicker.module.css";

// "कौन-सा यूकेलिप्टस लूँ?" — apni zameen dekho, wahi clone (har card us clone ke page ka link)
export default function SoilPicker({ lang, t }) {
  return (
    <section className={styles.soil} aria-labelledby="soil-title">
      <div className={styles.head}>
        <h2 id="soil-title" className={styles.title}>
          {tr(t.soilTitle, lang)}
        </h2>
        <p className={styles.sub}>{tr(t.soilSub, lang)}</p>
      </div>

      <ol className={styles.picks}>
        {t.soilPicks.map((p, i) => (
          <li key={p.slug} className={styles.pick} data-i={i}>
            <Link href={localize(lang, `/plants/${p.slug}`)} className={styles.link}>
              <span className={styles.landRow}>
                <Icon name="land" className={styles.landIcon} />
                <span className={styles.land}>{tr(p.land, lang)}</span>
              </span>
              <span className={styles.arrow} aria-hidden="true">
                ↓
              </span>
              <span className={styles.code}>{p.slug.toUpperCase()}</span>
              <span className={styles.why}>{tr(p.why, lang)}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
