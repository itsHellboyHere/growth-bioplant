"use client";

import { useEffect, useRef } from "react";
import { analyzeWord } from "./analyzeWord";
import { TIMING as T } from "./timing";
import styles from "./PaudhReveal.module.css";

/* =========================================================
   "पौध" reveal
   1. Poori screen pe nursery ka video (scroll ke saath chalte frames:
      haath mein paudha → camera peeche → poori nursery)
   2. Scroll pe video ek bade shabd ("पौध" / "Grow") ke andar simat jaata hai
      (canvas pe mitti rang ka parda, shabd ki shape ka ched — usme se video)
   3. Video bujhta hai, gradient mein "अमरूद. आम. सेब-बेर." + headline + call button
   Sab kuch ek scroll value (0→1) se; progress scroll ke peeche smooth chalta hai
   ========================================================= */

const PORTRAIT = "(max-aspect-ratio: 1/1)";
const FONT_SIZE = 200; // shabd naapne ka size — asli size JS scale se
const MAX_ZOOM = 80;

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const range = (s, [a, b]) => clamp01((s - a) / (b - a));

// Pehla + aakhri, phir har 8th, 4th, 2nd… — kam net pe bhi turant chale
function loadOrder(n) {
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

export default function PaudhStage({ lang, frames, word, caption, sub, plants, headline, more, alt, cta }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const mediaRef = useRef(null);
  const coverRef = useRef(null);
  const textRef = useRef(null);
  const captionRef = useRef(null);
  const subRef = useRef(null);
  const plantRefs = useRef([]);
  const headRef = useRef(null);
  const moreRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const media = mediaRef.current;
    const cover = coverRef.current;
    const mctx = media.getContext("2d");
    const cctx = cover.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection?.saveData === true;

    let disposed = false;
    let geo = null;
    let dpr = 1;
    let curtain = "#2a1a12";
    let target = reduceMotion ? 1 : 0; // scroll jahan hai
    let progress = target; // jo dikh raha hai (peeche-peeche chalta hai)
    let raf = 0;
    let lastFrame = -1;

    // ---------- Frames: portrait = 4:5, warna 16:9 · paas aane pe load ----------
    const COUNT = frames.count;
    let portrait = window.matchMedia(PORTRAIT).matches;
    let images = new Array(COUNT).fill(null);
    let loadId = 0;
    let near = false;

    const load = () => {
      if (!near) return;
      const id = ++loadId;
      images = new Array(COUNT).fill(null);
      lastFrame = -1;
      const base = portrait ? frames.mobile : frames.desktop;
      const list = reduceMotion
        ? [COUNT - 1]
        : loadOrder(COUNT).filter((i) => !saveData || i % 2 === 0 || i === COUNT - 1);
      let cursor = 0;
      const next = () => {
        if (disposed || id !== loadId || cursor >= list.length) return;
        const idx = list[cursor++];
        const img = new Image();
        img.decoding = "async";
        img.src = `${base}${String(idx + 1).padStart(3, "0")}.webp`;
        img
          .decode()
          .then(() => {
            if (disposed || id !== loadId) return;
            images[idx] = img;
            if (idx === 0 || idx === COUNT - 1) media.dataset.ready = "true";
            lastFrame = -1;
            drawMedia();
          })
          .catch(() => {})
          .finally(next);
      };
      for (let k = 0; k < 4; k++) next();
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !near) {
          near = true;
          load();
        }
      },
      { rootMargin: "120% 0px" }
    );
    io.observe(track);

    // "cover" — kinare kat jaayein, khaali jagah na rahe
    const paint = (img, alpha) => {
      const cw = media.width;
      const ch = media.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      mctx.globalAlpha = alpha;
      mctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    // Video ka frame (do frames ke beech crossfade)
    function drawMedia() {
      if (disposed || !media.width) return;
      const f = (reduceMotion ? 1 : clamp01(progress / T.framesEnd)) * (COUNT - 1);
      const key = Math.round(f * 20); // bina badlaav dobara mat banao
      if (key === lastFrame) return;
      const i = Math.floor(f);
      const a = f - i;
      const first = nearest(images, i);
      if (!first) return;
      lastFrame = key;
      paint(first, 1);
      const next = images[Math.min(COUNT - 1, i + 1)];
      if (a > 0.01 && next && next !== first) paint(next, a);
      mctx.globalAlpha = 1;
    }

    // ---------- Text layers ----------
    const setLayer = (el, opacity, y = 0, blur = 0) => {
      if (!el) return;
      el.style.opacity = opacity.toFixed(3);
      el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "none";
    };

    // ---------- Shabd ka hisaab: kitna bada, kahan, zoom kahan se ----------
    const layout = () => {
      if (disposed) return;
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (!W || !H) return;

      const cs = getComputedStyle(textRef.current);
      const stroke = lang === "hi" ? 4 : 2; // Hindi ko thoda mota — zyada video dikhe
      const font = `${cs.fontStyle} ${cs.fontWeight} ${FONT_SIZE}px ${cs.fontFamily}`;
      const { path, box, focus, focusHalf } = analyzeWord({
        word,
        font,
        stroke,
        aspect: W / H,
        res: Math.min(W, H) < 600 ? 3 : 4,
      });

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cover.width = Math.round(W * dpr);
      cover.height = Math.round(H * dpr);
      media.width = Math.round(W * Math.min(dpr, 1.5));
      media.height = Math.round(H * Math.min(dpr, 1.5));
      lastFrame = -1;
      curtain = getComputedStyle(stage).backgroundColor || curtain;

      const landscape = W > H;
      const k = Math.min(((landscape ? 0.7 : 0.86) * W) / box.w, ((landscape ? 0.5 : 0.32) * H) / box.h);
      const cy = H * (landscape ? 0.46 : 0.44);
      const fit = { x: W / 2 - k * (box.x + box.w / 2), y: cy - k * (box.y + box.h / 2) };
      // Shuru ka zoom: screen letter ke mote hisse ke andar → poori screen video
      const s0 = Math.max(k * 1.5, Math.min(MAX_ZOOM, (1.15 * (H / 2)) / focusHalf));

      geo = { W, H, k, fit, s0, focus, shape: new Path2D(path) };
      subRef.current.style.top = `${(fit.y + k * (box.y + box.h) + Math.max(20, H * 0.04)).toFixed(1)}px`;
      cover.dataset.ready = "true";
      apply();
    };

    // ---------- Scroll value (0→1) se sab kuch ----------
    function apply() {
      if (disposed) return;
      const s = progress;
      drawMedia();
      if (!geo) return;
      const { W, H, k, fit, s0, focus, shape } = geo;

      // 1. Zoom: bahut bade se (screen letter ke andar) → shabd apni jagah
      const z = easeInOut(clamp01((s - T.zoomStart) / (T.zoomEnd - T.zoomStart)));
      const out = easeInOut(range(s, T.wordOut));
      // log scale = zoom ki speed ek jaisi lagti hai (camera jaisa)
      const scale = Math.exp(lerp(Math.log(s0), Math.log(k), z)) * (1 - 0.06 * out);
      const fx = lerp(W / 2, k * focus.x + fit.x, z);
      const fy = lerp(H / 2, k * focus.y + fit.y, z);
      // Parda bharo, phir shabd ki shape kaat do (destination-out = ched)
      cctx.setTransform(1, 0, 0, 1, 0, 0);
      cctx.globalCompositeOperation = "source-over";
      cctx.clearRect(0, 0, cover.width, cover.height);
      cctx.fillStyle = curtain;
      cctx.fillRect(0, 0, cover.width, cover.height);
      cctx.globalCompositeOperation = "destination-out";
      const sd = scale * dpr;
      cctx.setTransform(sd, 0, 0, sd, (fx - scale * focus.x) * dpr, (fy - scale * focus.y) * dpr);
      cctx.fill(shape, "evenodd");

      cover.style.opacity = easeOut(range(s, T.curtainIn)).toFixed(3);

      // 2. Video bujhta hai → shabd parde mein ghul jaata hai
      media.style.opacity = (1 - out).toFixed(3);

      // 3. Caption (shuru) + shabd ke neeche line
      const cap = 1 - easeOut(range(s, T.captionOut));
      setLayer(captionRef.current, cap, (1 - cap) * -10);
      const subIn = easeOut(range(s, T.subIn));
      const subOut = range(s, T.subOut);
      setLayer(subRef.current, subIn * (1 - subOut), (1 - subIn) * 18 - subOut * 12, (1 - subIn) * 6);

      // 4. Paudhe — ek ke baad ek, neeche se + blur se saaf
      plantRefs.current.forEach((el, i) => {
        const a = T.plantsStart + i * T.plantsGap;
        const p = easeOut(range(s, [a, a + T.plantsDur]));
        setLayer(el, p, (1 - p) * 40, (1 - p) * 10);
      });

      // 5. Headline + line + call button
      const h = easeOut(range(s, T.headIn));
      setLayer(headRef.current, h, (1 - h) * 24, (1 - h) * 6);
      const m = easeOut(range(s, T.moreIn));
      setLayer(moreRef.current, m, (1 - m) * 18);
      const c = easeOut(range(s, T.ctaIn));
      setLayer(ctaRef.current, c, (1 - c) * 14);
      ctaRef.current.style.pointerEvents = c > 0.6 ? "auto" : "none";
    }

    // ---------- Scroll → progress (smooth, GSAP "scrub" jaisa) ----------
    const measure = () => {
      const rect = track.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      target = total > 0 ? clamp01(-rect.top / total) : 0;
    };

    const tick = () => {
      raf = 0;
      const diff = target - progress;
      progress = Math.abs(diff) < 0.0004 ? target : progress + diff * 0.14;
      apply();
      if (progress !== target) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // ---------- Resize (rotate bhi) ----------
    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const p = window.matchMedia(PORTRAIT).matches;
        if (p !== portrait) {
          portrait = p;
          load();
        }
        layout();
        onScroll();
      });
    };
    window.addEventListener("resize", onResize);

    // Font aane se pehle bhi layout (fallback), aane ke baad sahi wala
    layout();
    const cs = getComputedStyle(textRef.current);
    document.fonts
      ?.load(`${cs.fontStyle} ${cs.fontWeight} ${FONT_SIZE}px ${cs.fontFamily}`, word)
      .then(() => !disposed && layout())
      .catch(() => {});

    if (reduceMotion) {
      track.dataset.static = "true";
      apply();
    } else {
      measure();
      progress = target;
      apply();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      disposed = true;
      io.disconnect();
      cancelAnimationFrame(resizeRaf);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [frames, word, lang]);

  return (
    <section ref={trackRef} className={styles.track} aria-labelledby="paudh-title">
      <div ref={stageRef} className={styles.stage}>
        {/* Video (frames) — pehla frame CSS background mein, canvas aane tak */}
        <canvas ref={mediaRef} className={styles.media} role="img" aria-label={alt} />

        {/* Parda: mitti rang, shabd ki shape ka ched */}
        <canvas ref={coverRef} className={styles.cover} aria-hidden="true" />

        {/* Sirf font naapne + load karane ke liye (dikhta nahi) */}
        <span ref={textRef} className={styles.measure} aria-hidden="true">
          {word}
        </span>

        <p ref={captionRef} className={styles.caption}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.label}>{caption}</span>
        </p>

        <p ref={subRef} className={styles.sub}>
          {sub}
        </p>

        <div className={styles.end}>
          <p className={styles.plants}>
            <span className="sr-only">{word}. </span>
            {plants.map((p, i) => (
              <span
                key={p.text}
                ref={(el) => {
                  plantRefs.current[i] = el;
                }}
                className={`${styles.plant} ${styles[p.tone]}`}
              >
                {p.text}
              </span>
            ))}
          </p>
          <h2 id="paudh-title" ref={headRef} className={styles.head}>
            {headline}
          </h2>
          <p ref={moreRef} className={styles.more}>
            {more}
          </p>
          <div ref={ctaRef} className={styles.cta}>
            {cta}
          </div>
        </div>
      </div>
    </section>
  );
}
