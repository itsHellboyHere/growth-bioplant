"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localize, stripLocale, tr } from "@/i18n/config";
import { NAV_CTA, NAV_ITEMS, NAV_TEXT, isActive } from "@/content/nav";
import Brand from "@/components/Brand/Brand";
import LangSwitch from "@/components/LangSwitch/LangSwitch";
import NavLinks from "./NavLinks";
import MenuButton from "./MenuButton";
import MobileMenu from "./MobileMenu";
import styles from "./Navbar.module.css";

export default function Navbar({ lang }) {
  const pathname = usePathname() || "/";
  const { path } = stripLocale(pathname);
  const activeHref = NAV_ITEMS.find((item) => isActive(path, item.href))?.href ?? null;

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Scroll: thoda neeche → glass strong; neeche scroll → chhupo; upar scroll → wapas
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden((prev) => {
        if (y < 140) return false;
        if (y > lastY + 4) return true;
        if (y < lastY - 4) return false;
        return prev;
      });
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Menu khula ho to: page scroll band, Esc se band, desktop size pe apne aap band
  useEffect(() => {
    if (!open) return;
    const { style } = document.body;
    const prevOverflow = style.overflow;
    style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = (e) => {
      if (e.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={styles.header}
        data-scrolled={scrolled || undefined}
        data-hidden={(hidden && !open) || undefined}
        data-open={open || undefined}
      >
        <div className={styles.bar}>
          <Brand lang={lang} onClick={close} />

          <NavLinks lang={lang} items={NAV_ITEMS} activeHref={activeHref} label={tr(NAV_TEXT.main, lang)} />

          <div className={styles.actions}>
            <LangSwitch lang={lang} />
            <Link href={localize(lang, NAV_CTA.href)} className={styles.cta}>
              <span className={styles.label}>{tr(NAV_CTA.label, lang)}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true" className={styles.ctaIcon}>
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <MenuButton
              open={open}
              onToggle={() => setOpen((v) => !v)}
              label={tr(open ? NAV_TEXT.close : NAV_TEXT.open, lang)}
            />
          </div>
        </div>
      </header>

      <MobileMenu lang={lang} open={open} items={NAV_ITEMS} activeHref={activeHref} onNavigate={close} />
    </>
  );
}
