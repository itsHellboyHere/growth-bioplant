import Image from "next/image";
import { site } from "@/lib/site";
import styles from "./ComingSoon.module.css";

export default async function ComingSoon() {
  "use cache";

  const year = new Date().getFullYear();
  const years = year - site.foundedYear;

  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />

      <section className={styles.card}>
        <Image
          src="/brand/logo.png"
          alt={`${site.name} — ${site.tagline}`}
          width={640}
          height={505}
          priority
          className={styles.logo}
        />

        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          {years}+ years of growing green
        </p>

        <h1 className={styles.title}>
          Something new is <span className={styles.accent}>growing.</span>
        </h1>

        <p className={styles.text}>
          Our new website is being built with the same care we give every
          plant. We&apos;ll be blooming here very soon.
        </p>

        <div className={styles.progress} aria-label="Website in progress">
          <span className={styles.bar} />
        </div>
      </section>

      <footer className={styles.footer}>
        © {year} {site.name}
      </footer>
    </main>
  );
}
