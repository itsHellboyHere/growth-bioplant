"use client";

import { usePathname } from "next/navigation";
import { stripLocale } from "@/i18n/config";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import styles from "./Engage.module.css";

// Neeche-daayein hamesha dikhne wala WhatsApp button. Message mein likha jaata hai ki kis page se aaye
// (paudhe ke page par paudhe ka naam), taaki nursery ko turant pata chale ki kya chahiye.
export default function WhatsAppFab({ base, label, aria, message, pageNames, plantNames }) {
  const { path } = stripLocale(usePathname() || "/");
  const plantSlug = path.startsWith("/plants/") ? path.slice(8).split("/")[0] : null;
  const page = (plantSlug && plantNames[plantSlug]) || pageNames[path] || pageNames["/"];
  const href = `${base}?text=${encodeURIComponent(message.replace("{page}", page))}`;

  return (
    <a
      className={styles.fab}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={aria}
      data-lift={plantSlug ? "" : undefined}
    >
      <span className={styles.fabRing} aria-hidden="true" />
      <WhatsAppIcon className={styles.fabIcon} />
      <span className={styles.fabLabel}>{label}</span>
    </a>
  );
}
