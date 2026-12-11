import Image from "next/image";
import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import { COMING_SOON as T } from "@/content/comingSoon";
import MeshBackground from "@/components/MeshBackground/MeshBackground";
import LangSwitch from "@/components/LangSwitch/LangSwitch";
import styles from "./ComingSoon.module.css";

export default async function ComingSoon({ lang }) {
  "use cache";

  const year = new Date().getFullYear();
  const years = year - site.foundedYear;

  return (
    <main className={styles.page}>
      <MeshBackground />

      <header className={styles.topbar}>
        <LangSwitch lang={lang} />
      </header>

      <section className={styles.card}>
        <Image
          src="/brand/logo.png"
          alt={`${site.name} — ${tr(site.tagline, lang)}`}
          width={640}
          height={505}
          priority
          className={styles.logo}
        />

        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          {tr(T.eyebrow, lang).replace("{years}", years)}
        </p>

        <h1 className={styles.title}>
          {tr(T.titleLead, lang)}{" "}
          <span className={styles.accent}>{tr(T.titleAccent, lang)}</span>
        </h1>

        <p className={styles.text}>{tr(T.text, lang)}</p>

        <div className={styles.progress} role="progressbar" aria-label={tr(T.progressLabel, lang)}>
          <span className={styles.bar} />
        </div>
      </section>

      <footer className={styles.footer}>
        © {year} {site.name} · {tr(T.rights, lang)}
      </footer>
    </main>
  );
}
