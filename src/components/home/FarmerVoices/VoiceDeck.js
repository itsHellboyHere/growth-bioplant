"use client";

import { useEffect, useRef } from "react";
import styles from "./FarmerVoices.module.css";

/* =========================================================
   Cards ki gaddi — scroll (0 → 1) se ek-ek card udta hai
   - Saamne wala card upar-baayein ghoomta hua ud jaata hai
   - Peeche wale thoda neeche + chhote, ek ke peeche ek
   - Counter (01 / 04) + dots saath chalte hain
   Reduce motion: gaddi ki jagah seedhi list (CSS)
   ========================================================= */

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function VoiceDeck({ count, children }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const cards = [...stage.querySelectorAll("[data-card]")];
    const pips = [...stage.querySelectorAll("[data-pip]")];
    const current = stage.querySelector("[data-current]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      track.dataset.static = "true";
      return undefined;
    }

    let target = 0;
    let progress = 0;
    let raf = 0;
    let lastIdx = -1;

    function apply() {
      // Aakhri card ruka rahe — isliye (count - 1) tak hi udna
      const a = progress * (count - 1) * 1.08;
      cards.forEach((el, i) => {
        const gone = ease(clamp01(a - i)); // 0 = saamne, 1 = ud gaya
        const depth = Math.max(0, i - a); // peeche kitna
        let x = 0;
        let y = 0;
        let r = 0;
        let sc = 1;
        let o = 1;
        if (gone > 0 && i < count - 1) {
          x = -gone * 46;
          y = -gone * 70;
          r = -gone * 14;
          o = 1 - gone;
          sc = 1 - gone * 0.06;
        } else if (depth > 0) {
          const d = Math.min(depth, 3);
          y = d * 22;
          sc = 1 - d * 0.055;
          r = (i % 2 ? 1 : -1) * Math.min(d, 1) * 2.2;
          o = depth > 2.6 ? Math.max(0, 1 - (depth - 2.6) * 2.5) : 1;
        }
        el.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}${gone > 0 ? "%" : "px"}, 0) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        el.style.opacity = o.toFixed(3);
        el.style.visibility = o < 0.01 ? "hidden" : "visible";
        el.style.zIndex = String(count - i);
      });

      const idx = Math.min(count - 1, Math.round(clamp01(a / (count - 1)) * (count - 1)));
      if (idx !== lastIdx) {
        lastIdx = idx;
        current.textContent = String(idx + 1).padStart(2, "0");
        pips.forEach((p, i) => {
          if (i === idx) p.setAttribute("data-on", "");
          else p.removeAttribute("data-on");
        });
      }
    }

    const measure = () => {
      const rect = track.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      target = total > 0 ? clamp01(-rect.top / total) : 0;
    };
    const tick = () => {
      raf = 0;
      const d = target - progress;
      progress = Math.abs(d) < 0.0004 ? target : progress + d * 0.14;
      apply();
      if (progress !== target) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    progress = target;
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count]);

  return (
    <section ref={trackRef} className={styles.track} style={{ "--count": count }} aria-labelledby="voices-title">
      <div ref={stageRef} className={styles.stage}>
        {children}
      </div>
    </section>
  );
}
