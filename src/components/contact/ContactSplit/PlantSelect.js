"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./PlantSelect.module.css";

// Paudhe ka dropdown — har option mein paudhe ki photo, naam, chhoti line; category ke hisaab se group.
// Keyboard: ↑ ↓ chalao, Enter chuno, Esc band. value = slug | "advice" | ""
export default function PlantSelect({ groups, advice, value, onChange, placeholder, invalid, describedBy, labelId }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const id = useId();

  // Saare options ek line mein (keyboard ke liye)
  const flat = [...groups.flatMap((g) => g.items), advice];
  const selected = flat.find((o) => o.slug === value) || null;

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Active option dikhta rahe
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const openList = () => {
    const i = flat.findIndex((o) => o.slug === value);
    setActive(i >= 0 ? i : 0);
    setOpen(true);
  };
  const pick = (o) => {
    onChange(o.slug);
    setOpen(false);
  };

  const onKey = (e) => {
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openList();
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(flat.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(flat[active]);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
    }
  };

  // Har option ka number (keyboard ke liye) — render se pehle hi tay
  const indexOf = new Map(flat.map((o, k) => [o.slug, k]));
  const option = (o, extraClass = "") => {
    const idx = indexOf.get(o.slug);
    return (
      <li
        key={o.slug}
        id={`${id}-o${idx}`}
        data-i={idx}
        role="option"
        aria-selected={o.slug === value}
        className={`${styles.option} ${extraClass}`}
        data-active={idx === active}
        onPointerEnter={() => setActive(idx)}
        onClick={() => pick(o)}
      >
        <span className={styles.thumb}>
          {o.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={o.image} alt="" loading="lazy" />
          ) : (
            <span className={styles.ask}>?</span>
          )}
        </span>
        <span className={styles.text}>
          <span className={styles.name}>{o.name}</span>
          <span className={styles.short}>{o.short}</span>
        </span>
        {o.badge && (
          <span className={styles.badge}>
            <span className={styles.label}>{o.badge}</span>
          </span>
        )}
      </li>
    );
  };

  return (
    <div ref={rootRef} className={styles.root} data-open={open}>
      <button
        type="button"
        role="combobox"
        className={styles.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelId}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-o${active}` : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKey}
      >
        <span className={styles.thumb} data-empty={!selected}>
          {selected?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={selected.image} alt="" />
          ) : selected ? (
            <span className={styles.ask}>?</span>
          ) : (
            <span className={styles.seed} />
          )}
        </span>
        <span className={styles.text}>
          <span className={selected ? styles.name : styles.placeholder}>{selected ? selected.name : placeholder}</span>
          {selected && <span className={styles.short}>{selected.short}</span>}
        </span>
        <span className={styles.chev} aria-hidden="true" />
      </button>

      {open && (
        <ul ref={listRef} id={`${id}-list`} role="listbox" className={styles.list} aria-labelledby={labelId}>
          {groups.map((g) => (
            <li key={g.cat} role="presentation" className={styles.group}>
              <span className={styles.groupLabel}>{g.label}</span>
              <ul role="group" aria-label={g.label} className={styles.groupList}>
                {g.items.map((o) => option(o))}
              </ul>
            </li>
          ))}
          <li role="presentation" className={styles.group}>
            <ul role="group" className={styles.groupList}>
              {option(advice, styles.adviceOpt)}
            </ul>
          </li>
        </ul>
      )}
    </div>
  );
}
