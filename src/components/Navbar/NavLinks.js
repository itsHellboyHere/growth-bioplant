"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { localize, tr } from "@/i18n/config";
import styles from "./NavLinks.module.css";

// Desktop links — ek soft "pill" hover/focus ke saath link ke peeche slide karta hai,
// chhod do to wapas active page pe aa jaata hai. (DOM seedha update — koi re-render nahi)
export default function NavLinks({ lang, items, activeHref, label }) {
  const listRef = useRef(null);
  const pillRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    if (!list || !pill) return;

    const activeEl = () => list.querySelector('a[aria-current="page"]');

    const moveTo = (el, instant = false) => {
      if (!el) {
        pill.style.opacity = "0";
        return;
      }
      if (instant) pill.style.transition = "none";
      // List ke hisaab se position (li ke andar offsetLeft 0 deta hai)
      const listBox = list.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      pill.style.opacity = "1";
      pill.style.width = `${box.width}px`;
      pill.style.transform = `translateX(${box.left - listBox.left}px)`;
      if (instant) {
        pill.getBoundingClientRect(); // naya position lagao, phir animation wapas on
        pill.style.transition = "";
      }
    };

    const onEnter = (e) => {
      const a = e.target.closest("a");
      if (a && list.contains(a)) moveTo(a);
    };
    const onLeave = () => moveTo(activeEl());

    moveTo(activeEl(), true);
    list.addEventListener("pointerover", onEnter);
    list.addEventListener("pointerleave", onLeave);
    list.addEventListener("focusin", onEnter);
    list.addEventListener("focusout", onLeave);

    // Font load / resize pe width badalti hai — pill ko sync rakho
    const ro = new ResizeObserver(() => moveTo(activeEl(), true));
    ro.observe(list);

    return () => {
      list.removeEventListener("pointerover", onEnter);
      list.removeEventListener("pointerleave", onLeave);
      list.removeEventListener("focusin", onEnter);
      list.removeEventListener("focusout", onLeave);
      ro.disconnect();
    };
  }, [activeHref, lang]);

  return (
    <nav className={styles.nav} aria-label={label}>
      <ul ref={listRef} className={styles.list}>
        <span ref={pillRef} className={styles.pill} aria-hidden="true" />
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href} className={styles.item}>
              <Link
                href={localize(lang, item.href)}
                aria-current={active ? "page" : undefined}
                className={`${styles.link} ${active ? styles.active : ""}`}
              >
                <span className={styles.label}>{tr(item.label, lang)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
