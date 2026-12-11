import Image from "next/image";
import Link from "next/link";
import { localize, tr } from "@/i18n/config";
import { NAV_TEXT } from "@/content/nav";
import styles from "./Brand.module.css";

// Navbar ka logo: sprout mark + "GROWTH / BIOPLANT" wordmark
export default function Brand({ lang, onClick }) {
  return (
    <Link
      href={localize(lang, "/")}
      className={styles.brand}
      aria-label={`Growth Bioplant — ${tr(NAV_TEXT.home, lang)}`}
      onClick={onClick}
    >
      <Image src="/brand/mark.png" alt="" width={154} height={160} className={styles.mark} priority />
      <span className={styles.word} aria-hidden="true">
        <span className={styles.top}>Growth</span>
        <span className={styles.bottom}>Bioplant</span>
      </span>
    </Link>
  );
}
