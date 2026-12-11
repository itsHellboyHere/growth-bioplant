"use client";

import { useEffect, useRef } from "react";
import styles from "./SoilBurst.module.css";

// Hover pe "jaadu": gamle se mitti ke kankad uchhalte hain (gravity se girte),
// dhool ka puff uthta hai, aur sunehre/hare chamakte kan upar tairte hain.
// Canvas sirf effect ke dauraan chalta hai — baaki samay kuch nahi.
const SOIL = ["#3b281d", "#5a3a24", "#7a5235", "#9a6a43", "#c08a5a"];
const SPARK = ["#f6dfa0", "#ffe9b0", "#b6e07f", "#d9f2b5"];

function rand(min, max) {
  return min + Math.random() * (max - min);
}

export default function SoilBurst() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const card = canvas?.parentElement;
    if (!canvas || !card) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let particles = [];
    let puffs = [];
    let frame = 0;
    let last = 0;
    let lastBurst = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = card.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Mitti kahan se nikle — plant image ke gamle ka munh (image ke neeche se ~28% upar)
    const origin = () => {
      const cardBox = card.getBoundingClientRect();
      const img = card.querySelector("[data-soil-origin]");
      if (!img) return { x: cardBox.width * 0.7, y: cardBox.height * 0.75, spread: 60 };
      const b = img.getBoundingClientRect();
      return {
        x: b.left - cardBox.left + b.width / 2,
        y: b.bottom - cardBox.top - b.height * 0.28,
        spread: Math.max(30, b.width * 0.22),
      };
    };

    const burst = () => {
      const now = performance.now();
      if (reduce.matches || now - lastBurst < 450) return; // baar-baar hover pe spam nahi
      lastBurst = now;
      resize();
      const o = origin();

      // Mitti ke kankad — bahar aur upar uchhalte, phir girte
      for (let i = 0; i < 80; i++) {
        const angle = rand(-Math.PI * 0.95, -Math.PI * 0.05); // upar ki taraf pankha
        const speed = rand(3.5, 11);
        const size = rand(1.8, 6.2);
        particles.push({
          kind: "soil",
          x: o.x + rand(-o.spread, o.spread) * 0.6,
          y: o.y + rand(-6, 6),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - rand(0, 1.5),
          size,
          sides: Math.floor(rand(4, 7)),
          rot: rand(0, Math.PI * 2),
          vr: rand(-0.2, 0.2),
          color: SOIL[Math.floor(Math.random() * SOIL.length)],
          life: 0,
          maxLife: rand(900, 1500),
        });
      }

      // Jaadu ke chamakte kan — dheere upar tairte, timtimaate
      for (let i = 0; i < 30; i++) {
        particles.push({
          kind: "spark",
          x: o.x + rand(-o.spread * 1.3, o.spread * 1.3),
          y: o.y + rand(-40, 10),
          vx: rand(-1, 1),
          vy: rand(-3.6, -1.2),
          size: rand(2.2, 4.6),
          color: SPARK[Math.floor(Math.random() * SPARK.length)],
          phase: rand(0, Math.PI * 2),
          life: 0,
          maxLife: rand(1100, 1900),
        });
      }

      // Dhool ka puff + sunehri chamak ki lehar
      puffs.push({ kind: "dust", x: o.x, y: o.y, r: o.spread * 0.5, maxR: o.spread * 3, life: 0, maxLife: 800 });
      puffs.push({ kind: "ring", x: o.x, y: o.y, r: o.spread * 0.3, maxR: o.spread * 2.6, life: 0, maxLife: 700 });

      if (!frame) {
        last = now;
        frame = requestAnimationFrame(tick);
      }
    };

    const drawSoil = (p, alpha) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      for (let k = 0; k < p.sides; k++) {
        const a = (k / p.sides) * Math.PI * 2;
        const r = p.size * (0.7 + ((k * 37) % 10) / 25); // thoda bedaul — asli kankad jaisa
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawSpark = (p, alpha) => {
      const twinkle = 0.55 + 0.45 * Math.sin(p.phase + p.life / 70);
      ctx.save();
      ctx.globalAlpha = alpha * twinkle;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      // 4-kone wala sitara
      ctx.translate(p.x, p.y);
      ctx.beginPath();
      const s = p.size;
      ctx.moveTo(0, -s * 2);
      ctx.quadraticCurveTo(0, 0, s * 2, 0);
      ctx.quadraticCurveTo(0, 0, 0, s * 2);
      ctx.quadraticCurveTo(0, 0, -s * 2, 0);
      ctx.quadraticCurveTo(0, 0, 0, -s * 2);
      ctx.fill();
      ctx.restore();
    };

    const tick = (now) => {
      const dt = Math.min(40, now - last);
      last = now;
      const step = dt / 16.67;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      puffs = puffs.filter((f) => (f.life += dt) < f.maxLife);
      for (const f of puffs) {
        const t = f.life / f.maxLife;
        const r = f.r + (f.maxR - f.r) * (1 - (1 - t) ** 3);
        if (f.kind === "ring") {
          // Sunehri chamak ki patli lehar — jaadu chala
          ctx.save();
          ctx.globalAlpha = 0.7 * (1 - t);
          ctx.strokeStyle = "#f6dfa0";
          ctx.shadowColor = "#f6dfa0";
          ctx.shadowBlur = 14;
          ctx.lineWidth = 2.2 * (1 - t) + 0.4;
          ctx.beginPath();
          ctx.ellipse(f.x, f.y, r, r * 0.32, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
        g.addColorStop(0, `rgba(150, 100, 62, ${0.42 * (1 - t)})`);
        g.addColorStop(1, "rgba(150, 100, 62, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(f.x, f.y - r * 0.15, r, r * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      particles = particles.filter((p) => (p.life += dt) < p.maxLife);
      for (const p of particles) {
        const t = p.life / p.maxLife;
        if (p.kind === "soil") {
          p.vy += 0.34 * step; // gravity
          p.vx *= 0.99;
          p.x += p.vx * step;
          p.y += p.vy * step;
          p.rot += p.vr * step;
          drawSoil(p, t < 0.75 ? 1 : 1 - (t - 0.75) / 0.25);
        } else {
          p.x += p.vx * step;
          p.y += p.vy * step;
          p.vy *= 0.985;
          drawSpark(p, t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8);
        }
      }

      if (particles.length || puffs.length) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        ctx.clearRect(0, 0, w, h);
      }
    };

    // Desktop: hover · Phone: tap
    const onEnter = (e) => {
      if (e.pointerType === "mouse" || e.pointerType === "pen") burst();
    };
    const onDown = (e) => {
      if (e.pointerType === "touch") burst();
    };

    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointerdown", onDown, { passive: true });
    card.addEventListener("focusin", burst);
    window.addEventListener("resize", resize);
    return () => {
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointerdown", onDown);
      card.removeEventListener("focusin", burst);
      window.removeEventListener("resize", resize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} className={styles.canvas} aria-hidden="true" />;
}
