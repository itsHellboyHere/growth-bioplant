"use client";

import { useEffect, useRef } from "react";
import styles from "./GrowCta.module.css";

/* =========================================================
   CTA ka scroll — section screen mein aate-aate --g (0 → 1) badhta hai
   CSS isi se: aasmaan subah ka, suraj upar, paudhe ugte, text upar aata
   Magnetic buttons: mouse ki taraf halka khinchav (sirf mouse wale devices)
   ========================================================= */

const clamp01 = (v) => Math.min(1, Math.max(0, v));

export default function CtaStage({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.style.setProperty("--g", "1");
      return undefined;
    }

    let target = 0;
    let g = 0;
    let raf = 0;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // section ka top screen ke neeche se upar tak aaye → 0..1 (thoda pehle poora)
      target = clamp01((vh - r.top) / (Math.min(r.height, vh) * 1.05));
    };
    const tick = () => {
      raf = 0;
      const d = target - g;
      g = Math.abs(d) < 0.0005 ? target : g + d * 0.12;
      el.style.setProperty("--g", g.toFixed(4));
      if (g !== target) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    g = target;
    el.style.setProperty("--g", g.toFixed(4));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Magnetic buttons
    const fine = window.matchMedia("(pointer: fine)").matches;
    const mags = fine ? [...el.querySelectorAll("[data-magnetic]")] : [];
    const offs = mags.map((m) => {
      const move = (e) => {
        const b = m.getBoundingClientRect();
        const x = (e.clientX - (b.left + b.width / 2)) * 0.22;
        const y = (e.clientY - (b.top + b.height / 2)) * 0.3;
        m.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      };
      const leave = () => {
        m.style.transform = "";
      };
      m.addEventListener("pointermove", move);
      m.addEventListener("pointerleave", leave);
      return () => {
        m.removeEventListener("pointermove", move);
        m.removeEventListener("pointerleave", leave);
      };
    });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      offs.forEach((off) => off());
    };
  }, []);

  return (
    <section ref={ref} className={styles.section} aria-labelledby="cta-title">
      {children}
    </section>
  );
}
