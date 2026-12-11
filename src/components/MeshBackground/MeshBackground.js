"use client";

import { useEffect, useState } from "react";
import { MeshGradient } from "@paper-design/shaders-react";
import styles from "./MeshBackground.module.css";

// Brand greens + soft cream — light rakha hai taaki logo aur text saaf padhe
const COLORS = ["#f7fbf1", "#d9efc2", "#a8d67a", "#e9f6dc", "#5fae22", "#fdfcf5"];

export default function MeshBackground() {
  // "Reduce motion" on ho to gradient ruka hua dikhe
  const [speed, setSpeed] = useState(0.35);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setSpeed(mq.matches ? 0 : 0.35);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <div className={styles.wrap} aria-hidden="true">
      {/* CSS fallback — WebGL load hone se pehle / na chale to yahi dikhe */}
      <div className={styles.fallback} />
      <MeshGradient
        className={styles.canvas}
        colors={COLORS}
        distortion={0.85}
        swirl={0.45}
        grainMixer={0}
        grainOverlay={0.06}
        speed={speed}
        // Mobile pe battery/GPU bachane ke liye pixel limit
        maxPixelCount={1920 * 1080}
      />
      <div className={styles.veil} />
    </div>
  );
}
