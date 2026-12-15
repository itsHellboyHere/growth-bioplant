"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localize, stripLocale } from "@/i18n/config";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import styles from "./Engage.module.css";

const KEY = "gb-welcome-v1"; // naya version chahiye to v2 kar do — sabko dobara dikhega
const DELAY = 7000; // itni der baad...
const SCROLL = 0.22; // ...aur page ka itna hissa scroll hone par (ya 15 sec poore hone par)
const MAX_WAIT = 15000;

// Pehli baar aane walon ke liye chhota "नमस्ते" card — ek hi baar, thoda ruk kar.
// Poori screen nahi gherta (Google mobile par content dhakne wale popups ko pasand nahi karta),
// kone mein card / mobile par neeche sheet. Contact page par nahi dikhta (wahan form hi hai).
export default function WelcomeModal({ lang, base, image, kicker, title, text, choices, message, browse, later, close }) {
  const { path } = stripLocale(usePathname() || "/");
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const firstRef = useRef(null);
  const onContact = path === "/contact";

  useEffect(() => {
    if (onContact) return;
    let seen = false;
    try {
      seen = localStorage.getItem(KEY) === "1";
    } catch {
      seen = true; // storage band hai to pareshan mat karo
    }
    if (seen) return;

    const start = performance.now();
    let done = false;
    const tryOpen = (force) => {
      if (done) return;
      const waited = performance.now() - start;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - innerHeight);
      const scrolled = scrollY / max;
      if (force || (waited >= DELAY && scrolled >= SCROLL)) {
        done = true;
        setOpen(true);
      }
    };
    const onScroll = () => tryOpen(false);
    const t1 = setTimeout(() => tryOpen(false), DELAY);
    const t2 = setTimeout(() => tryOpen(true), MAX_WAIT);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      removeEventListener("scroll", onScroll);
    };
  }, [onContact]);

  // band karo aur yaad rakho (dobara nahi dikhega)
  const dismiss = useCallback(() => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
    setLeaving(true);
    setTimeout(() => setOpen(false), 260);
  }, []);

  // card khula hai — mobile par WhatsApp button chhupa do (card ke peeche se na jhaanke)
  useEffect(() => {
    if (!open) return;
    document.documentElement.setAttribute("data-welcome", "");
    return () => document.documentElement.removeAttribute("data-welcome");
  }, [open]);

  // khulte hi pehle option par focus; Escape se band
  useEffect(() => {
    if (!open) return;
    firstRef.current?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape") dismiss();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (!open) return null;

  const wa = (label) => `${base}?text=${encodeURIComponent(message.replace("{choice}", label))}`;

  return (
    <div className={styles.sheet} role="dialog" aria-modal="false" aria-labelledby="gb-welcome-title" data-leaving={leaving || undefined}>
      <button type="button" className={styles.x} onClick={dismiss} aria-label={close}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <div className={styles.media}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" />
        <span className={styles.kicker}>
          <span className={styles.label}>{kicker}</span>
        </span>
      </div>

      <div className={styles.body}>
        <p id="gb-welcome-title" className={styles.title}>
          {title}
        </p>
        <p className={styles.text}>{text}</p>

        <div className={styles.choices}>
          {choices.map((c, i) => (
            <a
              key={c.id}
              ref={i === 0 ? firstRef : undefined}
              className={styles.choice}
              href={wa(c.label)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={dismiss}
            >
              <WhatsAppIcon className={styles.choiceIcon} />
              <span className={styles.label}>{c.label}</span>
            </a>
          ))}
        </div>

        <div className={styles.row}>
          <Link className={styles.browse} href={localize(lang, "/plants")} onClick={dismiss}>
            <span className={styles.label}>{browse} →</span>
          </Link>
          <button type="button" className={styles.later} onClick={dismiss}>
            <span className={styles.label}>{later}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
