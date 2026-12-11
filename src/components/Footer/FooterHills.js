"use client";

import { useEffect, useRef } from "react";
import styles from "./FooterHills.module.css";

// Pahadiyan — peeche wali zyada neeche se uthti hain (parallax).
// --fp: footer screen mein aate waqt 0 → 1. Sirf ek number update, re-render nahi.
const HILLS = [
  { d: "M0,180 C180,120 360,110 540,150 C720,190 900,120 1080,110 C1260,100 1380,140 1440,150 L1440,320 L0,320 Z", fill: "#d6e5bd", depth: 110 },
  { d: "M0,210 C200,170 380,160 560,195 C760,235 940,170 1120,160 C1280,152 1380,185 1440,195 L1440,320 L0,320 Z", fill: "#b3d08f", depth: 85 },
  { d: "M0,240 C220,205 420,215 620,240 C820,265 1000,215 1180,205 C1320,198 1400,225 1440,232 L1440,320 L0,320 Z", fill: "#86b35a", depth: 60 },
  { d: "M0,268 C240,245 460,250 700,270 C920,288 1120,252 1300,250 C1370,249 1420,258 1440,262 L1440,320 L0,320 Z", fill: "#c4552f", depth: 35 },
  { d: "M0,292 C260,276 520,280 760,292 C1000,304 1220,282 1440,286 L1440,320 L0,320 Z", fill: "#3b281d", depth: 0 },
];

export default function FooterHills() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        el.style.setProperty("--fp", "1");
        return;
      }
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Pahadi neeche se screen mein aaye (0) → screen ke beech tak pahunche (1)
      const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.6)));
      el.style.setProperty("--fp", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={styles.hills} aria-hidden="true">
      {HILLS.map((hill, i) => (
        <svg
          key={i}
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className={styles.hill}
          style={{ "--depth": hill.depth }}
        >
          <path d={hill.d} fill={hill.fill} />
        </svg>
      ))}
    </div>
  );
}
