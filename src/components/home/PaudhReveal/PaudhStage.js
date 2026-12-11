"use client";

import { useEffect, useRef } from "react";
import { analyzeWord } from "./analyzeWord";
import { TIMING as T } from "./timing";
import styles from "./PaudhReveal.module.css";

/* =========================================================
   "पौध" reveal
   1. Poori screen pe nursery ka drone video (loop mein chalta, SNP jaisa)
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

export default function PaudhStage({ lang, video: VIDEO, word, caption, sub, plants, headline, more, alt, cta }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const mediaRef = useRef(null);
  const videoRef = useRef(null);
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
    const video = videoRef.current;
    const cover = coverRef.current;
    const cctx = cover.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection?.saveData === true;
    const useVideo = !reduceMotion && !saveData;

    let disposed = false;
    let geo = null;
    let dpr = 1;
    let curtain = "#2a1a12";
    let target = reduceMotion ? 1 : 0; // scroll jahan hai
    let progress = target; // jo dikh raha hai (peeche-peeche chalta hai)
    let raf = 0;

    // ---------- Video: sirf paas aane pe load, sirf dikhne pe chale ----------
    let portrait = window.matchMedia(PORTRAIT).matches;
    let near = false;
    let inView = false;

    const syncPlay = () => {
      if (!useVideo || !video.dataset.src) return;
      const should = inView && progress < T.wordOut[1];
      if (should && video.paused) video.play().catch(() => {});
      else if (!should && !video.paused) video.pause();
    };

    const setSource = () => {
      if (!useVideo || !near) return;
      const src = (portrait ? VIDEO.mobile : VIDEO.desktop).src;
      if (video.dataset.src === src) return;
      video.dataset.src = src;
      media.dataset.playing = "false";
      video.src = src;
      video.load();
      syncPlay();
    };

    const onPlaying = () => {
      media.dataset.playing = "true";
    };
    video.addEventListener("playing", onPlaying);

    const ioNear = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !near) {
          near = true;
          setSource();
        }
      },
      { rootMargin: "100% 0px" }
    );
    const ioView = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      syncPlay();
    });
    ioNear.observe(track);
    ioView.observe(track);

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
      syncPlay();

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
          setSource();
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
      ioNear.disconnect();
      ioView.disconnect();
      video.removeEventListener("playing", onPlaying);
      video.pause();
      cancelAnimationFrame(resizeRaf);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [VIDEO, word, lang]);

  return (
    <section ref={trackRef} className={styles.track} aria-labelledby="paudh-title">
      <div ref={stageRef} className={styles.stage}>
        {/* Drone video + poster (poster = jab tak video na chale / Data Saver) */}
        <div ref={mediaRef} className={styles.media} data-playing="false" role="img" aria-label={alt}>
          <picture>
            <source media={PORTRAIT} srcSet={VIDEO.mobile.poster} />
            <img className={styles.poster} src={VIDEO.desktop.poster} alt="" loading="lazy" decoding="async" />
          </picture>
          <video ref={videoRef} className={styles.video} muted playsInline loop preload="none" aria-hidden="true" />
        </div>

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
