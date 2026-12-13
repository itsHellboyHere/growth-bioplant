"use client";

import { useEffect, useRef } from "react";
import { ARC_PATH } from "./RouteArc";
import { PASS_TIMING as T } from "./timing";
import styles from "./PaudhPass.module.css";

/* =========================================================
   "पौध पास" ka scroll engine
   Section screen pe chipka rehta hai; scroll (0 → 1) se ticket banti hai:
   1. Ticket neeche se ghoomti hui aati hai (halka 3D tilt)
   2. FROM → TO arc khinchta hai, chhota paudha us par udta hai
   3. 4 fields split-flap board ki tarah palat ke rukte hain
   4. "बुक्ड" mohar girti hai (ticket halka sa hilti hai) + barcode
   5. Stub dotted line pe fatkar khisakta hai → WhatsApp / call
   Progress scroll ke peeche smooth chalta hai (GSAP scrub jaisa, bina GSAP)
   ========================================================= */

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const range = (s, [a, b]) => clamp01((s - a) / (b - a));
const pair = (v) => v.split(",").map(Number);
// Mohar ka "thap" — upar se gire, thoda dabe, baith jaaye
const thud = (t) => (t < 0.7 ? easeInOut(t / 0.7) * 1.04 : 1.04 - 0.04 * easeOut((t - 0.7) / 0.3));

export default function PassStage({ children }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const q = (sel) => stage.querySelector(sel);
    const qa = (sel) => [...stage.querySelectorAll(sel)];

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const portraitMq = window.matchMedia("(max-aspect-ratio: 1/1)");

    const ticket = q("[data-ticket]");
    const route = q("[data-route]");
    const routeEnd = q("[data-route-end]");
    const plane = q("[data-plane]");
    const photo = q("[data-photo]");
    const stamp = q("[data-stamp]");
    const pnr = q("[data-pnr]");
    const stub = q("[data-stub]");
    const note = q("[data-note]");
    const cta = q("[data-cta]");
    const railFill = q("[data-rail]");
    const stations = qa("[data-station]");
    const flaps = qa("[data-flap]").map((el) => ({
      el,
      r: pair(el.dataset.flap),
      n: Number(el.dataset.count),
      roll: el.querySelector("[data-roll]"),
      last: -1,
    }));

    // Arc ka raasta — paudha isi pe chalega (viewBox 240 x 70)
    const svgNS = "http://www.w3.org/2000/svg";
    const probe = document.createElementNS(svgNS, "path");
    probe.setAttribute("d", ARC_PATH);
    const arcLen = probe.getTotalLength();

    let target = reduceMotion ? 1 : 0;
    let progress = target;
    let raf = 0;

    const show = (el, o, y = 0, extra = "") => {
      if (!el) return;
      el.style.opacity = o.toFixed(3);
      el.style.visibility = o < 0.01 ? "hidden" : "visible";
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) ${extra}`;
    };

    function apply() {
      const s = progress;
      const portrait = portraitMq.matches;

      // 1. Ticket entry — neeche se, ghoomti hui, 3D tilt se seedhi
      const tin = easeOut(range(s, T.ticketIn));
      // 4. Mohar girte waqt ticket halka sa hilti hai
      const st = range(s, T.stamp);
      const shake = st > 0.6 && st < 1 ? Math.sin((st - 0.6) * 40) * (1 - st) * 6 : 0;
      ticket.style.opacity = (0.2 + 0.8 * tin).toFixed(3);
      ticket.style.transform =
        `perspective(1400px) translate3d(0, ${((1 - tin) * 22).toFixed(2)}vh, 0) ` +
        `rotateX(${((1 - tin) * 28).toFixed(2)}deg) ` +
        `rotate(${((1 - tin) * -5 + shake * 0.15).toFixed(2)}deg) ` +
        `scale(${(0.92 + 0.08 * tin + (shake ? 0.004 : 0)).toFixed(4)})`;

      // 2. Raasta khinchta hai + paudha udta hai
      const rp = easeInOut(range(s, T.route));
      // non-scaling-stroke → dash screen pixels mein, isliye asli lambai naapo
      const scale = route.ownerSVGElement.getBoundingClientRect().width / 240 || 1;
      const dash = arcLen * scale;
      route.style.strokeDasharray = `${dash.toFixed(1)} ${(dash + 4).toFixed(1)}`;
      route.style.strokeDashoffset = (dash * (1 - rp)).toFixed(2);
      routeEnd.style.opacity = rp > 0.98 ? "1" : "0.25";
      const pt = probe.getPointAtLength(rp * arcLen);
      const pt2 = probe.getPointAtLength(Math.min(arcLen, rp * arcLen + 1));
      const ang = (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI;
      plane.style.left = `${((pt.x / 240) * 100).toFixed(3)}%`;
      plane.style.top = `${((pt.y / 70) * 100).toFixed(3)}%`;
      plane.style.transform = `translate(-50%, -50%) rotate(${(ang * 0.5).toFixed(1)}deg) scale(${(0.8 + 0.2 * Math.sin(rp * Math.PI)).toFixed(3)})`;
      plane.style.opacity = rp > 0.001 ? "1" : "0";

      // Photo — parda hat'ta hai (clip) + halka zoom-out
      const ph = easeOut(range(s, T.photo));
      photo.style.clipPath = portrait
        ? `inset(0 0 ${((1 - ph) * 100).toFixed(2)}% 0 round 16px)`
        : `inset(${((1 - ph) * 100).toFixed(2)}% 0 0 0 round 16px)`;
      photo.style.setProperty("--zoom", (1.18 - 0.18 * ph).toFixed(4));

      // 3. Split-flap — decoys palat ke asli value pe rukta hai
      for (const f of flaps) {
        const p = range(s, f.r);
        const pos = easeOut(p) * (f.n - 1);
        if (Math.abs(pos - f.last) < 0.001) continue;
        f.last = pos;
        f.roll.style.transform = `translate3d(0, calc(${(-pos).toFixed(4)} * var(--flap-h)), 0)`;
        f.el.dataset.on = p > 0.001 ? "true" : "false";
        f.el.dataset.done = p >= 1 ? "true" : "false";
      }

      // 4. Mohar — bade se girti hai, ghoomti hui baith jaati hai
      const sp = st > 0 ? thud(st) : 0;
      stamp.style.opacity = st > 0 ? Math.min(1, st * 2.2).toFixed(3) : "0";
      stamp.style.visibility = st > 0 ? "visible" : "hidden";
      stamp.style.transform = `scale(${(2.4 - 1.4 * sp).toFixed(3)}) rotate(${(-28 + 16 * sp).toFixed(2)}deg)`;
      const pn = easeOut(range(s, T.pnr));
      show(pnr, pn, (1 - pn) * 8);

      // 5. Stub fatta hai — desktop: daayein khisakta, phone: neeche
      const tr = easeOut(range(s, T.tear));
      stub.style.transform = portrait
        ? `translate3d(0, ${(tr * 8).toFixed(2)}px, 0) rotate(${(tr * -2).toFixed(2)}deg)`
        : `translate3d(${(tr * (window.innerHeight < 520 ? 10 : 34)).toFixed(2)}px, ${(tr * 4).toFixed(2)}px, 0) rotate(${(tr * (window.innerHeight < 520 ? 2.5 : 4)).toFixed(2)}deg)`;
      stub.dataset.torn = tr > 0.02 ? "true" : "false";
      const c = easeOut(range(s, T.cta));
      show(note, 1 - c, -c * 8);
      show(cta, c, (1 - c) * 12);
      cta.style.pointerEvents = c > 0.6 ? "auto" : "none";

      // Station patti
      const rl = range(s, T.rail);
      railFill.style.transform = `scaleX(${rl.toFixed(4)})`;
      stations.forEach((el, i) => {
        const on = rl >= i / (stations.length - 1) - 0.001;
        if (on) el.setAttribute("data-on", "");
        else el.removeAttribute("data-on");
      });
    }

    // ---------- Scroll → progress (smooth) ----------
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

    if (reduceMotion) {
      track.dataset.static = "true";
      apply();
    } else {
      measure();
      progress = target;
      apply();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }
    track.dataset.ready = "true";

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={trackRef} className={styles.track} aria-labelledby="pass-title">
      <div ref={stageRef} className={styles.stage}>
        {children}
      </div>
    </section>
  );
}
