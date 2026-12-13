"use client";

import { useLayoutEffect, useRef } from "react";
import styles from "./Catalog.module.css";

// सभी · यूकेलिप्टस · फलदार · वन पौधे — sliding pill ke saath
export default function CategoryPills({ filters, value, onChange }) {
  const wrapRef = useRef(null);
  const pillRef = useRef(null);

  useLayoutEffect(() => {
    const move = () => {
      const wrap = wrapRef.current;
      const btn = wrap?.querySelector(`[data-id="${value}"]`);
      if (!btn) return;
      const a = wrap.getBoundingClientRect();
      const b = btn.getBoundingClientRect();
      pillRef.current.style.transform = `translateX(${(b.left - a.left + wrap.scrollLeft).toFixed(1)}px)`;
      pillRef.current.style.width = `${b.width.toFixed(1)}px`;
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [value]);

  return (
    <div className={styles.pills} ref={wrapRef} role="tablist">
      <span className={styles.pillBg} ref={pillRef} aria-hidden="true" />
      {filters.map((f) => (
        <button
          key={f.id}
          type="button"
          role="tab"
          aria-selected={value === f.id}
          data-id={f.id}
          className={styles.pill}
          onClick={() => onChange(f.id)}
        >
          <span className={styles.label}>{f.label}</span>
        </button>
      ))}
    </div>
  );
}
