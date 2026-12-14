"use client";

import { useEffect, useRef } from "react";
import { POSES, WORDS, EXIT, bgStops } from "./timing";
import styles from "./GrowShowcase.module.css";

/* =========================================================
   Klimt Wine jaisa showcase
   - Ek chipki hui screen, beech mein asli 3D gamla (Three.js, lazy)
   - Scroll 0→1 se: gamle ki pose (POSES), background ka rang,
     text layers ([data-in]), shabd ek-ek karke gehre ([data-word]),
     chapter ke [data-step] pe data-active
   - Loader: GLB aane tak (Klimt ka "Passion and culture loading…")
   ========================================================= */

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (t) => t * t * (3 - 2 * t);
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

function sampleColor(stops, p) {
  let i = stops.findIndex(([q]) => q >= p);
  if (i <= 0) return stops[Math.max(0, i)][1];
  const [p0, c0] = stops[i - 1];
  const [p1, c1] = stops[i];
  const t = smooth(clamp01((p - p0) / (p1 - p0 || 1)));
  const A = hex(c0);
  const B = hex(c1);
  return `rgb(${A.map((v, k) => Math.round(v + (B[k] - v) * t)).join(",")})`;
}

function samplePose(p) {
  let i = POSES.findIndex(([q]) => q >= p);
  if (i <= 0) return { ...POSES[Math.max(0, i)][1] };
  const [p0, a] = POSES[i - 1];
  const [p1, b] = POSES[i];
  const t = smooth(clamp01((p - p0) / (p1 - p0 || 1)));
  const out = {};
  for (const k of Object.keys(a)) out[k] = a[k] + (b[k] - a[k]) * t;
  return out;
}

export default function ShowcaseStage({ model, chapterBgs, chapterRanges, fallback, fallbackAlt, label, loading, children }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const loaderRef = useRef(null);
  const pctRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const loaderEl = loaderRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stops = bgStops(chapterBgs);

    const pair = (v) => v.split(",").map(Number);
    const layers = [...stage.querySelectorAll("[data-in]")].map((el) => ({ el, r: pair(el.dataset.in) }));
    const words = [...stage.querySelectorAll("[data-word]")];
    const steps = [...stage.querySelectorAll("[data-step]")];

    let disposed = false;
    let scene = null;
    let target = 0;
    let progress = 0;
    let inView = false;
    let raf = 0;
    let activeStep = -2;
    let narrow = window.innerWidth / window.innerHeight < 0.85;

    // ---------- Loader ----------
    const setPct = (f) => {
      const pct = Math.round(f * 100);
      pctRef.current.textContent = `${pct}%`;
      loaderEl.style.setProperty("--l", `${pct}%`);
    };
    const hideLoader = () => {
      loaderEl.dataset.done = "true";
    };

    // ---------- Scroll ----------
    const readScroll = () => {
      const r = track.getBoundingClientRect();
      const total = track.offsetHeight - window.innerHeight;
      target = total > 0 ? clamp01(-r.top / total) : 0;
    };

    const setLayer = (el, [a, b, c, d], p) => {
      const o = p < b ? clamp01((p - a) / (b - a || 1)) : 1 - clamp01((p - c) / (d - c || 1));
      const y = p < b ? (1 - o) * 26 : -(1 - o) * 26;
      el.style.opacity = o.toFixed(3);
      el.style.visibility = o < 0.01 ? "hidden" : "visible";
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };

    const apply = (time) => {
      const p = progress;
      stage.style.setProperty("--bg", sampleColor(stops, p));
      stage.style.setProperty("--p", p.toFixed(4));
      // Aakhir mein gamla + pill fade (CSS --out padhta hai)
      stage.style.setProperty("--out", clamp01((p - EXIT[0]) / (EXIT[1] - EXIT[0])).toFixed(3));
      stage.dataset.dark = String(p < 0.075);
      for (const l of layers) setLayer(l.el, l.r, p);

      // Shabd ek-ek karke: 0.18 → 1 opacity
      const wt = clamp01((p - WORDS[0]) / (WORDS[1] - WORDS[0])) * words.length;
      for (let i = 0; i < words.length; i++) {
        words[i].style.opacity = (0.16 + 0.84 * clamp01(wt - i)).toFixed(3);
      }

      // Kaunsa chapter (hero/kahani = -1)
      let step = -1;
      chapterRanges.forEach(([a, b], i) => {
        if (p >= a - 0.01 && p < b + 0.02) step = i;
      });
      if (step !== activeStep) {
        activeStep = step;
        for (const el of steps) el.dataset.active = String(Number(el.dataset.step) === step);
      }

      if (scene) {
        const pose = samplePose(p);
        // Patli (portrait) screen pe gamla beech mein hi rahe
        if (narrow) pose.x = 0;
        if (!reduceMotion) {
          // Halka saans lena — gamla kabhi bilkul jama hua na lage
          pose.ry += Math.sin(time * 0.0006) * 0.05;
          pose.y += Math.sin(time * 0.0009) * 0.006;
        }
        scene.setPose(pose);
        scene.render();
      }
    };

    const loop = (time) => {
      raf = 0;
      if (disposed) return;
      const diff = target - progress;
      progress = reduceMotion || Math.abs(diff) < 0.0003 ? target : progress + diff * 0.1;
      apply(time);
      // Dikh raha hai to chalta rahe (saans), warna sirf scroll pe
      if (inView && (scene || progress !== target)) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && !disposed) raf = requestAnimationFrame(loop);
    };
    const onScroll = () => {
      readScroll();
      kick();
    };

    // ---------- 3D: paas aane pe load ----------
    let started = false;
    const start = async () => {
      if (started) return;
      started = true;
      try {
        const { createPlantScene } = await import("./plantScene");
        if (disposed) return;
        scene = createPlantScene(canvas, { src: model.src, draco: model.draco, onProgress: setPct });
        await scene.ready;
        if (disposed) return;
        setPct(1);
        stage.dataset.ready = "true";
        hideLoader();
        kick();
      } catch {
        // WebGL ya model nahi chala → seedhi photo
        stage.dataset.fallback = "true";
        hideLoader();
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView) {
          start();
          kick();
        }
      },
      { rootMargin: "60% 0px" }
    );
    io.observe(track);

    const ro = new ResizeObserver(() => {
      narrow = window.innerWidth / window.innerHeight < 0.85;
      scene?.resize();
      kick();
    });
    ro.observe(canvas);

    // 8 second mein bhi na aaye to loader hata do (page atke nahi)
    const safety = setTimeout(hideLoader, 8000);

    window.addEventListener("scroll", onScroll, { passive: true });
    readScroll();
    progress = target;
    apply(0);

    return () => {
      disposed = true;
      clearTimeout(safety);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      scene?.dispose();
    };
  }, [model, chapterBgs, chapterRanges]);

  return (
    <section ref={trackRef} className={styles.track} aria-label={label}>
      <div ref={stageRef} className={styles.stage} data-dark="true">
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        {/* WebGL na chale to */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.fallback} src={fallback} alt={fallbackAlt} loading="lazy" />
        {children}
      </div>

      {/* Klimt ka loader — gamla mitti se bharta hai. Bina JS ke bhi 6s mein khud chhup jaata hai (CSS) */}
      <div ref={loaderRef} className={styles.loader} aria-hidden="true">
        <span className={styles.loaderPot}>
          <span className={styles.loaderSoil} />
        </span>
        <span ref={pctRef} className={styles.loaderPct}>
          0%
        </span>
        <span className={styles.loaderText}>{loading}</span>
      </div>
    </section>
  );
}
