"use client";

import { useEffect, useRef } from "react";
import styles from "./GrowJourney.module.css";

/* =========================================================
   Ugta hua paudha (Klimt wine jaisa tareeka)
   - Blender se render hue 180 frames (webp, transparent) canvas pe
   - Scroll 0→1 = frame 1→180; progress scroll ke peeche smooth chalta hai
   - Jis chapter mein frame hai, uske [data-step] pe data-active="true"
   - Background ka rang chapter ke hisaab se dheere badalta hai (--bg)
   - Mobile / data-saver pe har doosra frame (aadha download)
   ========================================================= */

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => {
  const A = hex(a);
  const B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
};

export default function JourneyStage({ stages, frames, alt, loading, label, children }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const posterRef = useRef(null);
  const loaderRef = useRef(null);
  const pctRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection?.saveData === true;
    const light = saveData || window.matchMedia("(max-width: 700px)").matches;
    const steps = [...stage.querySelectorAll("[data-step]")];
    const N = frames.count;

    // ---------- Kaun-se frames: mobile pe har doosra ----------
    const list = [];
    for (let i = 1; i <= N; i += light ? 2 : 1) list.push(i);
    if (list[list.length - 1] !== N) list.push(N);
    const src = (i) => `${frames.path}${String(i).padStart(3, "0")}${frames.ext}`;

    // Pehle har 8wa frame (scroll turant chale), phir beech ke
    const order = [];
    const seen = new Set();
    for (const stride of [8, 4, 2, 1]) {
      for (let k = 0; k < list.length; k += stride) {
        if (!seen.has(k)) {
          seen.add(k);
          order.push(k);
        }
      }
    }

    const imgs = new Array(list.length).fill(null);
    let disposed = false;
    let loaded = 0;
    const firstPass = Math.ceil(list.length / 8);
    let ready = false;

    const markReady = () => {
      if (ready) return;
      ready = true;
      loaderRef.current.dataset.done = "true";
      draw(true);
    };

    // 6 ek saath download, baaki line mein
    let next = 0;
    const pump = () => {
      if (disposed || next >= order.length) return;
      const k = order[next++];
      const im = new Image();
      im.decoding = "async";
      im.onload = () => {
        if (disposed) return;
        imgs[k] = im;
        loaded++;
        if (!ready) {
          const pct = Math.min(100, Math.round((loaded / firstPass) * 100));
          pctRef.current.textContent = `${pct}%`;
          loaderRef.current.style.setProperty("--l", `${pct}%`);
          if (loaded >= firstPass) markReady();
        }
        if (k === 0 || Math.abs(nearestIndex() - k) < 3) draw(true);
        pump();
      };
      im.onerror = () => {
        loaded++;
        pump();
      };
      im.src = src(list[k]);
    };

    // ---------- Canvas size ----------
    let W = 0;
    let H = 0;
    let dpr = 1;
    const size = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      draw(true);
    };

    // ---------- Scroll ----------
    let target = 0;
    let progress = 0;
    let lastDrawn = -1;
    let raf = 0;

    const readScroll = () => {
      const r = track.getBoundingClientRect();
      const total = track.offsetHeight - window.innerHeight;
      target = total > 0 ? clamp01(-r.top / total) : 0;
    };

    const frameAt = (p) => 1 + p * (N - 1);
    const nearestIndex = () => {
      const f = frameAt(progress);
      // list ke andar sabse paas wala index
      let lo = 0;
      let hi = list.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (list[mid] < f) lo = mid + 1;
        else hi = mid;
      }
      return lo > 0 && Math.abs(list[lo - 1] - f) < Math.abs(list[lo] - f) ? lo - 1 : lo;
    };

    function draw(force) {
      if (disposed || !W) return;
      let k = nearestIndex();
      if (!force && k === lastDrawn) return;
      // Ye frame abhi nahi aaya? Sabse paas ka aaya hua dikhao
      if (!imgs[k]) {
        let best = -1;
        for (let d = 1; d < list.length; d++) {
          if (imgs[k - d]) {
            best = k - d;
            break;
          }
          if (imgs[k + d]) {
            best = k + d;
            break;
          }
        }
        if (best < 0) return;
        k = best;
      }
      const im = imgs[k];
      lastDrawn = k;
      const s = Math.min((W * dpr) / im.naturalWidth, (H * dpr) / im.naturalHeight);
      const w = im.naturalWidth * s;
      const h = im.naturalHeight * s;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(im, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
      posterRef.current.dataset.hidden = "true";
    }

    // Chapter, rang, progress patti
    let activeStep = -1;
    const apply = () => {
      const f = frameAt(progress);
      let i = stages.findIndex((s) => f < s.to);
      if (i < 0) i = stages.length - 1;
      if (i !== activeStep) {
        activeStep = i;
        for (const el of steps) el.dataset.active = String(Number(el.dataset.step) === i);
        for (const el of steps) el.dataset.past = String(Number(el.dataset.step) < i);
      }
      // Chapter ke aakhri 25% mein agle chapter ka rang ghulta hai
      const cur = stages[i];
      const nxt = stages[i + 1];
      const t = nxt ? clamp01((f - (cur.to - (cur.to - cur.from) * 0.25)) / ((cur.to - cur.from) * 0.25)) : 0;
      stage.style.setProperty("--bg", nxt ? mix(cur.bg, nxt.bg, t) : cur.bg);
      stage.style.setProperty("--p", progress.toFixed(4));
      draw(false);
    };

    const tick = () => {
      raf = 0;
      if (disposed) return;
      const diff = target - progress;
      progress = reduceMotion || Math.abs(diff) < 0.0004 ? target : progress + diff * 0.14;
      apply();
      if (progress !== target) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      readScroll();
      kick();
    };

    // ---------- Start: paas aane pe download ----------
    let started = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          started = true;
          for (let n = 0; n < 6; n++) pump();
        }
      },
      { rootMargin: "120% 0px" }
    );
    io.observe(track);

    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    window.addEventListener("scroll", onScroll, { passive: true });
    readScroll();
    progress = target;
    apply();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [stages, frames]);

  return (
    <section ref={trackRef} className={styles.track} aria-label={label}>
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.plant}>
          {/* Pehla frame turant (SEO + JS aane se pehle); canvas aate hi chhup jaata hai */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={posterRef}
            className={styles.poster}
            src={`${frames.path}001${frames.ext}`}
            alt={alt}
            width="960"
            height="1200"
            fetchPriority="high"
          />
          <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
          <p ref={loaderRef} className={styles.loader} aria-hidden="true">
            <span className={styles.loaderPot}>
              <span className={styles.loaderSoil} />
            </span>
            <span className={styles.label}>{loading}</span>
            <span ref={pctRef} className={styles.loaderPct}>
              0%
            </span>
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}
