import Link from "next/link";
import { localize, tr } from "@/i18n/config";
import { site } from "@/lib/site";
import { HOME } from "@/content/home";
import CallButton from "@/components/CallButton/CallButton";
import ImageSlot from "@/components/ImageSlot/ImageSlot";
import HeroScroll from "./HeroScroll";
import styles from "./Hero.module.css";

// Greenhouse-arch hero:
// shuru mein — headline + zameen se uthta arch (nursery photo) + do tilted cards
// scroll pe — text upar fade, cards bahar phailte, arch poori screen ban jaata hai + caption
export default async function Hero({ lang }) {
  "use cache";

  const t = HOME.hero;
  const years = new Date().getFullYear() - site.foundedYear;

  return (
    <HeroScroll className={styles.track}>
      <div className={styles.stage}>
        {/* ---------- Arch → full screen photo ---------- */}
        <div className={styles.arch}>
          <div className={styles.archMedia}>
            <ImageSlot
              src={t.images.main.src}
              alt={tr(t.images.main.alt, lang)}
              placeholder={t.images.main.placeholder}
              tone="sage"
              priority
            />
          </div>
          <div className={styles.archShade} aria-hidden="true" />
          <div className={styles.caption}>
            <p className={styles.captionTitle}>{tr(t.caption, lang)}</p>
            <p className={styles.captionSub}>{tr(t.captionSub, lang)}</p>
          </div>
        </div>

        {/* ---------- Side cards ---------- */}
        <div className={`${styles.card} ${styles.cardLeft}`} aria-hidden="true">
          <ImageSlot
            src={t.images.left.src}
            alt={tr(t.images.left.alt, lang)}
            placeholder={t.images.left.placeholder}
            tone="blush"
            sizes="(min-width: 900px) 260px, 40vw"
          />
        </div>
        <div className={`${styles.card} ${styles.cardRight}`} aria-hidden="true">
          <ImageSlot
            src={t.images.right.src}
            alt={tr(t.images.right.alt, lang)}
            placeholder={t.images.right.placeholder}
            tone="butter"
            sizes="(min-width: 900px) 260px, 40vw"
          />
        </div>

        {/* ---------- Text ---------- */}
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" />
            <span className={styles.eyebrowLabel}>{tr(t.eyebrow, lang).replace("{years}", years)}</span>
          </p>

          <h1 className={styles.title}>
            <span className={styles.titleLine}>{tr(t.titleLead, lang)}</span>{" "}
            <span className={`${styles.titleLine} ${styles.accent}`}>{tr(t.titleAccent, lang)}</span>
          </h1>

          <p className={styles.text}>{tr(t.text, lang)}</p>

          <div className={styles.actions}>
            <CallButton lang={lang} label={tr(t.call, lang)} />
            <Link href={localize(lang, t.explore.href)} className={styles.secondary}>
              <span className={styles.secondaryLabel}>{tr(t.explore.label, lang)}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </HeroScroll>
  );
}
