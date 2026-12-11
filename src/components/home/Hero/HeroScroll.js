"use client";

import { useEffect, useRef } from "react";

// Do kaam:
// 1. Layout — text jahan khatam ho, arch wahin se shuru (--h0), bachi jagah text ko neeche
//    khiska ke balance (--shift). Har phone (SE se Pro Max, landscape) pe sahi baithta hai.
// 2. Scroll — pinned progress (0 → 1) CSS variable --p mein. Animation saari CSS mein.
export default function HeroScroll({ className, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stage = el.firstElementChild; // 100svh — mobile URL bar se nahi hilta
    const content = el.querySelector("[data-hero-content]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastWidth = 0;
    let lastHeight = 0;

    const layout = () => {
      if (!stage || !content) return;
      const vh = stage.clientHeight;
      const shift = parseFloat(el.style.getPropertyValue("--shift")) || 0;
      const bottom = content.offsetTop + content.offsetHeight - shift; // shift ke bina asli bottom
      const gap = Math.max(18, vh * 0.035);
      const available = vh - bottom - gap;
      const h0 = Math.min(Math.max(available, vh * 0.26), vh * 0.5);
      const leftover = Math.max(0, available - h0);
      el.style.setProperty("--h0", `${Math.round(h0)}px`);
      el.style.setProperty("--shift", `${Math.round(leftover * 0.4)}px`);
      lastWidth = window.innerWidth;
      lastHeight = vh;
    };

    const progress = () => {
      frame = 0;
      if (reduce.matches) {
        el.style.setProperty("--p", "0");
        el.removeAttribute("data-expanded");
        return;
      }
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      // Text gayab ho jaaye to uske buttons click na hon
      if (p > 0.3) el.setAttribute("data-expanded", "");
      else el.removeAttribute("data-expanded");
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(progress);
    };

    // Sirf width / asli height badle tab layout dobara (scroll mein URL bar se nahi)
    const onResize = () => {
      if (window.innerWidth !== lastWidth || Math.abs(stage.clientHeight - lastHeight) > 40) layout();
      onScroll();
    };

    layout();
    progress();
    document.fonts?.ready.then(layout); // font load ke baad text ki height badalti hai

    const ro = new ResizeObserver(() => layout());
    if (content) ro.observe(content);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    reduce.addEventListener("change", onScroll);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
}
