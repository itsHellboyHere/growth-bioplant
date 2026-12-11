"use client";

import { useEffect, useRef } from "react";

/* =========================================================
   Scroll-scrub frames (canvas)
   - Section ruk jaata hai (sticky); scroll ka progress (0→1) = video ka samay
   - Do frames ke beech crossfade → 60 frames mein bhi smooth
   - Phone: 4:5 frames · desktop: 16:9 · section ke paas aane pe hi download
   - Pehle pehla/aakhri, phir har 8th, 4th, 2nd frame → kam net pe bhi turant chale
   - Reduce motion / Data Saver: ek static frame + saara text
   Text layers (beats, rail) DOM attributes se — React re-render nahi
   ========================================================= */

const FRAMES_END = 0.86; // iske baad aakhri frame ruka rehta hai (CTA padhne ka samay)
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);

function loadOrder(n) {
  const seen = new Set([0, n - 1]);
  const out = [0, n - 1];
  for (const step of [8, 4, 2, 1]) {
    for (let i = 0; i < n; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        out.push(i);
      }
    }
  }
  return out;
}

// Har beat kab dikhe: [aana shuru, poora, jaana shuru, gaya]
function beatWindows(count) {
  const span = FRAMES_END / count;
  return Array.from({ length: count }, (_, i) => {
    const a = i * span + 0.02;
    const b = a + 0.06;
    const isLast = i === count - 1;
    return isLast ? [a, b, 2, 2] : [a, b, a + span - 0.08, a + span - 0.02];
  });
}

export default function FrameScroller({ className, frames, alt, beatCount, children }) {
  const trackRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    const stage = track?.firstElementChild;
    if (!track || !canvas || !stage) return;
    const ctx = canvas.getContext("2d");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection?.saveData === true;
    const staticMode = reduce || saveData;
    const mobile = window.matchMedia("(max-aspect-ratio: 1/1)").matches;
    const base = mobile ? frames.mobile : frames.desktop;
    const count = frames.count;
    const url = (i) => `${base}${String(i + 1).padStart(3, "0")}.webp`;

    const images = new Array(count).fill(null);
    const beats = [...track.querySelectorAll("[data-beat]")];
    const steps = [...track.querySelectorAll("[data-step]")];
    const eyebrow = track.querySelector('[data-layer="eyebrow"]');
    const railFill = track.querySelector('[data-layer="rail"]');
    const windows = beatWindows(beatCount);

    let progress = 0;
    let frame = 0;
    let started = false;
    let disposed = false;

    // ---------- Canvas ----------
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(stage.clientWidth * dpr);
      canvas.height = Math.round(stage.clientHeight * dpr);
      draw();
    };

    const nearest = (i) => {
      if (images[i]) return images[i];
      for (let d = 1; d < count; d++) {
        if (images[i - d]) return images[i - d];
        if (images[i + d]) return images[i + d];
      }
      return null;
    };

    // object-fit: cover jaisa
    const paint = (img, alpha) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    const draw = () => {
      if (disposed) return;
      const pos = (staticMode ? 1 : clamp01(progress / FRAMES_END)) * (count - 1);
      const i0 = Math.floor(pos);
      const i1 = Math.min(count - 1, i0 + 1);
      const frac = pos - i0;
      const a = nearest(i0);
      if (!a) return;
      paint(a, 1);
      const b = images[i1];
      if (b && frac > 0.01 && b !== a) paint(b, frac);
      ctx.globalAlpha = 1;
    };

    // ---------- Text layers ----------
    const setLayer = (el, o, y = 0, blur = 0) => {
      el.style.opacity = o.toFixed(3);
      el.style.visibility = o < 0.01 ? "hidden" : "visible";
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "none";
    };

    const layers = () => {
      const s = staticMode ? 1 : progress;
      // Shuru mein gol kinaron wala card → poori screen
      const open = ease(clamp01(s / 0.1));
      stage.style.setProperty("--open", open.toFixed(3));

      if (eyebrow) {
        const e = 1 - ease(clamp01((s - 0.2) / 0.08));
        setLayer(eyebrow, staticMode ? 1 : e, (1 - e) * -10);
      }

      beats.forEach((el, i) => {
        const [a, b, c, d] = windows[i];
        let o;
        let y;
        if (staticMode) {
          o = i === beats.length - 1 ? 1 : 0;
          y = 0;
        } else if (s < b) {
          const t = ease(clamp01((s - a) / (b - a)));
          o = t;
          y = (1 - t) * 40;
        } else if (s < c) {
          o = 1;
          y = 0;
        } else {
          const t = ease(clamp01((s - c) / (d - c)));
          o = 1 - t;
          y = -t * 30;
        }
        setLayer(el, o, y, (1 - o) * 8);
        el.style.pointerEvents = o > 0.6 ? "auto" : "none";
      });

      const fill = clamp01(s / FRAMES_END);
      if (railFill) railFill.style.transform = `scaleX(${fill.toFixed(3)})`;
      steps.forEach((el, i) => {
        const on = fill >= (i / (steps.length - 1)) * 0.999;
        if (on) el.setAttribute("data-on", "");
        else el.removeAttribute("data-on");
      });
    };

    // ---------- Scroll ----------
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      progress = total > 0 ? clamp01(-rect.top / total) : 0;
      layers();
      draw();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // ---------- Frames load (sirf paas aane pe) ----------
    const start = () => {
      if (started) return;
      started = true;
      const order = staticMode ? [count - 1] : loadOrder(count);
      let k = 0;
      const next = () => {
        if (disposed || k >= order.length) return;
        const i = order[k++];
        const img = new Image();
        img.decoding = "async";
        img.src = url(i);
        img
          .decode()
          .then(() => {
            if (disposed) return;
            images[i] = img;
            if (i === 0 || i === count - 1) canvas.dataset.ready = "true";
            draw();
          })
          .catch(() => {})
          .finally(next);
      };
      for (let c = 0; c < 4; c++) next(); // 4 saath-saath
    };

    const io = new IntersectionObserver(([e]) => e.isIntersecting && start(), { rootMargin: "150% 0px" });
    io.observe(track);

    if (staticMode) track.dataset.static = "true";
    resize();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      disposed = true;
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [frames, beatCount]);

  return (
    <section ref={trackRef} className={className}>
      <div data-stage="">
        <canvas ref={canvasRef} role="img" aria-label={alt} />
        {children}
      </div>
    </section>
  );
}
