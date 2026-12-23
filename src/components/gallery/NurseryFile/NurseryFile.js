"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { HINT_H, PAPER, SPINE, layoutFor, pose, restState, step } from "./geometry";
import CoverFace from "./CoverFace";
import PrintSheet from "./PrintSheet";
import WoodPeg from "./WoodPeg";
import styles from "./NurseryFile.module.css";

/* Nursery File — 21st.dev ke "Frosted Folder Lookbook" ka idea, nursery ke rang mein:
   khaki gatte ki sarkari-style file, hare kapde ki spine, sutli wala paudhe ka tag, lakdi ki chimti.
   File cursor ki taraf mudti hai, roshni gatte par chalti hai. Hover par andar ki photos uthti hain.
   Kholne par chimti hatti hai, cover spine par ghoom kar girta hai, photos table par phail jaati hain;
   band karne par sab wapas. */
export default function NurseryFile({
  no,
  noLabel,
  title,
  subtitle,
  line,
  footer,
  stamp,
  stampSub,
  tag,
  sheets,
  openLabel,
  closeLabel,
  defaultOpen = false,
  height = "100svh",
}) {
  const list = sheets.slice(0, 4);
  const n = list.length;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [open, setOpen] = useState(defaultOpen);
  const [L, setL] = useState(null);

  const rootRef = useRef(null);
  const shellRef = useRef(null);
  const coverRef = useRef(null);
  const faceRef = useRef(null);
  const pegRef = useRef(null);
  const springRef = useRef(null);
  const sheetRefs = useRef([]);
  const m = useRef({
    L: null,
    S: restState(n, defaultOpen),
    open: defaultOpen,
    raf: 0,
    last: 0,
    reduced: false,
    mx: 0,
    my: 0,
    tx: 0,
    ty: 0,
    vx: 0,
    vy: 0,
    hover: 0,
    lift: 0,
    vl: 0,
  });

  // Har frame: springs ki haalat ko transforms mein badlo (React re-render nahi — seedha style)
  const paint = useCallback(() => {
    const s = m.current;
    const lay = s.L;
    const shell = shellRef.current;
    const cover = coverRef.current;
    if (!lay || !shell || !cover) return;
    const P = pose(lay, s.S, s.lift);
    const amp = 10 - 7.5 * (P.angle / 180);
    shell.style.transformOrigin = (lay.W / 2 - P.bx).toFixed(1) + "px " + (lay.cy - P.by).toFixed(1) + "px";
    shell.style.transform =
      "translate3d(" + P.bx.toFixed(2) + "px," + P.by.toFixed(2) + "px,0) rotateX(" +
      (-s.ty * amp).toFixed(3) + "deg) rotateY(" + (s.tx * amp).toFixed(3) + "deg)";
    shell.style.setProperty("--lx", (50 + s.tx * 40).toFixed(1) + "%");
    shell.style.setProperty("--ly", (38 + s.ty * 34).toFixed(1) + "%");
    shell.style.setProperty("--fl", P.flash.toFixed(3));
    cover.style.transform = "rotateY(" + (-P.angle).toFixed(2) + "deg)";
    if (faceRef.current) faceRef.current.style.opacity = P.front ? "1" : "0";
    for (let i = 0; i < P.prints.length; i++) {
      const el = sheetRefs.current[i];
      if (!el) continue;
      const q = P.prints[i];
      // file ke andar photos cover se gehri hain, isliye jhukne par thoda ulta sarakti hain
      const deep = (1 - Math.max(0, Math.min(1, q.p))) * lay.fw * 0.007 * (1 + i * 0.2);
      el.style.transform =
        "translate3d(" + (q.x - lay.pw / 2 - P.bx - s.tx * deep).toFixed(2) + "px," +
        (q.y - lay.ph / 2 - P.by - s.ty * deep).toFixed(2) + "px,0) rotate(" + q.r.toFixed(3) + "deg)";
      el.style.zIndex = P.front ? "2" : "6";
    }
    // chimti table par padi hai, file par nahi: file ki apni chaal wapas ghatao
    const peg = pegRef.current;
    if (peg)
      peg.style.transform =
        "translate3d(" + (P.clip.x - lay.jaw.x - (P.bx - lay.closed.x)).toFixed(2) + "px," +
        (P.clip.y - lay.jaw.y).toFixed(2) + "px,0) rotate(" + P.clip.r.toFixed(2) + "deg)";
    // spring ka dhaatu roshni ke saath chamakta hai
    if (springRef.current)
      springRef.current.setAttribute("gradientTransform", "rotate(" + (18 + s.tx * 50 + s.ty * 24).toFixed(1) + " .5 .5)");
  }, []);

  // Animation loop — sirf tab chalta hai jab kuch hil raha ho
  const kick = useCallback(() => {
    const s = m.current;
    if (s.raf) return;
    s.last = 0;
    const tick = () => {
      const now = performance.now();
      const dt = s.last ? Math.min(100, now - s.last) : 16;
      s.last = now;
      let still = true;
      if (s.reduced) {
        s.S = restState(s.S.prints.length, s.open);
        s.tx = s.ty = s.vx = s.vy = s.lift = s.vl = 0;
      } else {
        still = step(s.S, s.open, dt);
        // tilt aur lift bhi springs par — cursor hile to file mein wazan lage
        let left = dt / 1000;
        while (left > 1e-6) {
          const h = Math.min(left, 0.008);
          left -= h;
          s.vx += ((s.mx - s.tx) * 70 - s.vx * 11.5) * h;
          s.tx += s.vx * h;
          s.vy += ((s.my - s.ty) * 70 - s.vy * 11.5) * h;
          s.ty += s.vy * h;
          s.vl += ((s.hover - s.lift) * 150 - s.vl * 14) * h;
          s.lift += s.vl * h;
        }
        if (Math.abs(s.mx - s.tx) > 0.002 || Math.abs(s.my - s.ty) > 0.002 || Math.abs(s.vx) > 0.01 || Math.abs(s.vy) > 0.01)
          still = false;
        if (Math.abs(s.hover - s.lift) > 0.003 || Math.abs(s.vl) > 0.01) still = false;
      }
      paint();
      s.raf = still ? 0 : requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
  }, [paint]);

  // Stage ka size badle to layout dobara; reduced-motion ka dhyan
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const state = m.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    state.reduced = mq.matches;
    const onMq = () => {
      state.reduced = mq.matches;
      kick();
    };
    mq.addEventListener("change", onMq);
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      if (r.width < 10 || r.height < 10) return;
      const lay = layoutFor(r.width, r.height, n);
      state.L = lay;
      if (state.S.prints.length !== n) state.S = restState(n, state.open);
      setL(lay);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", onMq);
      cancelAnimationFrame(state.raf);
      state.raf = 0;
    };
  }, [n, kick]);

  useLayoutEffect(() => {
    paint();
  }, [L, paint]);

  const toggle = useCallback(
    (next) => {
      const s = m.current;
      const to = next === undefined ? !s.open : next;
      if (to === s.open) return;
      s.open = to;
      if (to) s.hover = 0;
      setOpen(to);
      kick();
    },
    [kick],
  );

  // Escape se band — focus kahin bhi ho
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") toggle(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, toggle]);

  const onPointerMove = (e) => {
    const s = m.current;
    if (e.pointerType !== "mouse" || s.reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    s.mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    s.my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    kick();
  };
  const onPointerLeave = () => {
    const s = m.current;
    s.mx = s.my = 0;
    s.hover = 0;
    kick();
  };
  // file par mouse aaye to andar ki photos uthti hain (sirf band file mein)
  const setHover = (e, v) => {
    const s = m.current;
    if (e.pointerType !== "mouse" || s.reduced) return;
    s.hover = s.open ? 0 : v;
    kick();
  };
  const onShellEnter = (e) => setHover(e, 1);
  const onShellLeave = (e) => setHover(e, 0);

  const fw = L ? L.fw : 0;
  const fh = L ? L.fh : 0;
  const pw = L ? L.pw : 0;
  const vars = {
    "--t": (L ? Math.max(18, Math.min(34, fw * 0.075)) : 20).toFixed(2) + "px",
    "--s": (L ? Math.max(9, Math.min(13, fw * 0.03)) : 10).toFixed(2) + "px",
    "--c": (L ? Math.max(10, Math.min(13.5, pw * 0.058)) : 11).toFixed(2) + "px",
    "--m": (L ? Math.max(6, Math.round(pw * 0.05)) : 8) + "px",
    "--lx": "50%",
    "--ly": "38%",
    "--fl": "0",
    height,
    minHeight: height,
  };
  const bcW = L ? L.bcW : 0;

  return (
    <div
      ref={rootRef}
      className={styles.root}
      data-open={open || undefined}
      style={vars}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.rig} style={{ visibility: L ? "visible" : "hidden" }}>
        <div
          ref={shellRef}
          className={styles.shell}
          style={{ width: fw, height: fh }}
          onClick={() => toggle()}
          onPointerEnter={onShellEnter}
          onPointerLeave={onShellLeave}
        >
          <div className={styles.back} aria-hidden="true" />
          {L && !L.compact ? <div className={styles.tab} aria-hidden="true" /> : null}
          {PAPER.map((k, i) => (
            <div
              key={i}
              className={styles.paper}
              data-ruled={i === PAPER.length - 1 || undefined}
              aria-hidden="true"
              style={{
                left: ((0.5 + k.dx - k.w / 2) * 100).toFixed(2) + "%",
                top: ((0.5 + k.dy - k.h / 2) * 100).toFixed(2) + "%",
                width: (k.w * 100).toFixed(2) + "%",
                height: (k.h * 100).toFixed(2) + "%",
                transform: "rotate(" + k.r + "deg)",
              }}
            />
          ))}
          {list.map((sh, i) => (
            <PrintSheet
              key={sh.image}
              sheet={sh}
              width={pw}
              height={L ? L.ph : 0}
              open={open}
              sheetRef={(el) => {
                sheetRefs.current[i] = el;
              }}
              onClick={(e) => {
                if (m.current.open) e.stopPropagation();
              }}
            />
          ))}
          <div ref={coverRef} className={styles.cover} style={{ left: SPINE * 100 + "%", transformOrigin: "0 50%" }}>
            <div className={styles.sheen} aria-hidden="true" />
            <CoverFace
              faceRef={faceRef}
              no={no}
              noLabel={noLabel}
              title={title}
              subtitle={subtitle}
              line={line}
              footer={footer}
              stamp={stamp}
              stampSub={stampSub}
              tag={tag}
              tagH={fh * 0.2}
            />
          </div>
          <div className={styles.spine} style={{ width: SPINE * 100 + "%" }} aria-hidden="true" />
          <WoodPeg
            ref={pegRef}
            springRef={springRef}
            uid={uid}
            className={styles.peg}
            width={bcW}
            style={{
              marginLeft: fw - bcW * (104 / 120),
              marginTop: fh * 0.415 - bcW * (32 / 120),
              transformOrigin: "80% 50%",
            }}
          />
        </div>
      </div>
      <button
        type="button"
        className={styles.hint}
        style={{ bottom: L ? L.vp : 18, height: HINT_H }}
        aria-expanded={open}
        onClick={() => toggle()}
      >
        <i aria-hidden="true" />
        <span className={styles.hintLabel}>{open ? closeLabel : openLabel}</span>
      </button>
    </div>
  );
}
