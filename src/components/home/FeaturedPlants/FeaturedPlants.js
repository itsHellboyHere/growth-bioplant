import Link from "next/link";
import { localize, tr } from "@/i18n/config";
import { HOME } from "@/content/home";
import PlantCard from "./PlantCard";
import styles from "./FeaturedPlants.module.css";

// 4 featured plants — 2 rows × 2 cards. Desktop pe hover wala card chauda, bagal wala patla.
export default function FeaturedPlants({ lang }) {
  const t = HOME.featured;
  const rows = [t.items.slice(0, 2), t.items.slice(2, 4)];

  return (
    <section className={styles.section} aria-labelledby="featured-title">
      <div className={styles.head}>
        <div>
          <p className={styles.eyebrow}>{tr(t.eyebrow, lang)}</p>
          <h2 id="featured-title" className={styles.title}>
            {tr(t.titleLead, lang)} <span className={styles.accent}>{tr(t.titleAccent, lang)}</span>
          </h2>
        </div>
        <Link href={localize(lang, t.viewAll.href)} className={styles.viewAll}>
          <span className={styles.viewAllLabel}>{tr(t.viewAll.label, lang)}</span>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      <div className={styles.rows}>
        {rows.map((row, r) => (
          <div key={r} className={styles.row}>
            {row.map((item, i) => (
              <PlantCard key={item.slug} lang={lang} item={item} index={r * 2 + i} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
