"use client";

import { useEffect, useRef } from "react";
import styles from "./RouteMap.module.css";

// Drawing ka dabba — screen mein aate hi data-drawn="true" (CSS line kheenchti hai, pin girte hain)
export default function RouteDraw({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.drawn = "true";
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure ref={ref} className={styles.map}>
      {children}
    </figure>
  );
}
