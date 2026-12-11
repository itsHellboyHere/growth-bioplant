"use client";

import { useEffect, useRef } from "react";

/* =========================================================
   Full-cover video scroll (SNP GrowthScroll wala andaaz)
   - Section lamba hai, andar ka hissa screen pe chipka rehta hai → scroll = samay
   - Canvas pe 60 frames, do frames ke beech crossfade → makkhan jaisa smooth
   - Scroll ke peeche progress dheere-dheere chalta hai (GSAP "scrub" jaisa, bina GSAP)
   - Phone: 4:5 frames · desktop: 16:9 · paas aane pe hi download
   - Data Saver pe aadhe frames · Reduce motion pe aakhri frame + aakhri kadam
   ========================================================= */

const clamp01 = (v) => Math.min(1, Math.max(0, v));

// Pehla + aakhri, phir har 8th, 4th, 2nd… — kam net pe bhi scroll turant kaam kare
function order(n) {
  const seen = new Set([0, n - 1]);
  const out = [0, n - 1];
  for (const step of [8, 4, 2, 1]) {
    for (let i = 0; i < n; i += step) {
      if (seen.has(i)) continue;
      seen.add(i);
      out.push(i);
    }
  }
  return out;
}

function nearest(images, i) {
  if (images[i]) return images[i];
  for (let d = 1; d < images.length; d++) {
    if (images[i - d]) return images[i - d];
    if (images[i + d]) return images[i + d];
  }
  return null;
}

export default function FrameScroller({ frames, alt, steps, styles, children }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const copyRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const copy = copyRef.current;
    if (!section || !canvas || !copy) return;
    const ctx2d = canvas.getContext("2d");
    const fill = copy.querySelector("[data-fill]");

    const COUNT = frames.count;
    const base = window.matchMedia("(max-width: 760px)").matches ? frames.mobile : frames.desktop;
    const src = (i) => `${base}${String(i + 1).padStart(3, "0")}.webp`;
    const saveData = navigator.connection?.saveData === true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const images = new Array(COUNT).fill(null);
    let disposed = false;
    let target = reduce ? 1 : 0; // scroll jahan hai
    let progress = target; // jo dikh raha hai (peeche-peeche chalta hai)
    let lastStep = -1;
    let raf = 0;

    // ---------- Canvas (retina, max 2x) ----------
    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      draw();
    };

    // "cover" — kinare kat jaayein, khaali jagah na rahe
    const paint = (img, alpha) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx2d.globalAlpha = alpha;
      ctx2d.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    function draw() {
      if (disposed || !canvas.width) return;
      const f = progress * (COUNT - 1);
      const i = Math.floor(f);
      const a = f - i;
      const first = nearest(images, i);
      if (!first) return;
      paint(first, 1);
      const next = images[Math.min(COUNT - 1, i + 1)];
      if (a > 0.01 && next && next !== first) paint(next, a);
      ctx2d.globalAlpha = 1;
    }

    // ---------- Text kadam + progress patti ----------
    const apply = () => {
      draw();
      const step = Math.min(steps - 1, Math.floor(progress * steps * 0.999 + 0.0001));
      if (step !== lastStep) {
        lastStep = step;
        copy.dataset.step = String(step);
      }
      if (fill) fill.style.transform = `scaleX(${clamp01(progress).toFixed(4)})`;
    };

    // ---------- Scroll → progress (smooth "scrub") ----------
    const measure = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      target = total > 0 ? clamp01(-rect.top / total) : 0;
    };

    const tick = () => {
      raf = 0;
      const diff = target - progress;
      progress = Math.abs(diff) < 0.0005 ? target : progress + diff * 0.16;
      apply();
      if (progress !== target) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // ---------- Frames: paas aane pe load ----------
    let started = false;
    const load = () => {
      if (started) return;
      started = true;
      const list = reduce
        ? [COUNT - 1]
        : order(COUNT).filter((i) => !saveData || i % 2 === 0 || i === COUNT - 1);
      let cursor = 0;
      const next = () => {
        if (disposed || cursor >= list.length) return;
        const idx = list[cursor++];
        const img = new Image();
        img.decoding = "async";
        img.src = src(idx);
        img
          .decode()
          .then(() => {
            if (disposed) return;
            images[idx] = img;
            draw();
          })
          .catch(() => {})
          .finally(next);
      };
      for (let k = 0; k < 4; k++) next();
    };

    const io = new IntersectionObserver(([e]) => e.isIntersecting && load(), { rootMargin: "120% 0px" });
    io.observe(section);
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);

    if (reduce) {
      apply();
    } else {
      measure();
      progress = target;
      apply();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      disposed = true;
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [frames, steps]);

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="orchard-title">
      <div className={styles.sticky}>
        <div className={styles.stage}>
          <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label={alt} />
          <div className={styles.shade} aria-hidden="true" />
        </div>

        <div ref={copyRef} className={styles.copy} data-step="0">
          {children}
        </div>
      </div>
    </section>
  );
}
