"use client";

import { useLayoutEffect, useRef, useState } from "react";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import { basket } from "../basket/basketStore";
import { waLink } from "../basket/whatsapp";
import CloneCompare from "./CloneCompare";
import styles from "./CloneLab.module.css";

/* =========================================================
   Clone Lab — P23 · 288 · 405 · 413
   Tab chuno → photo pe bada clone number badalta hai, daayein uski khaasiyat
   "तुलना देखें" → chaaron ek table mein
   Saara text server se translate hokar aata hai (props)
   ========================================================= */

const DEFAULT_QTY = 1000;

export default function CloneLab({ head, clones, labels, common, ui, image, whatsappHref, basketNames }) {
  const [active, setActive] = useState(0);
  const [compare, setCompare] = useState(false);
  const [added, setAdded] = useState(false);
  const tabsRef = useRef(null);
  const pillRef = useRef(null);
  const c = clones[active];

  // Sliding pill — active tab ke neeche khisakti hai
  useLayoutEffect(() => {
    const wrap = tabsRef.current;
    const pill = pillRef.current;
    const move = () => {
      const btn = wrap?.querySelector(`[data-tab="${active}"]`);
      if (!btn || !pill) return;
      const a = wrap.getBoundingClientRect();
      const b = btn.getBoundingClientRect();
      pill.style.transform = `translateX(${(b.left - a.left).toFixed(1)}px)`;
      pill.style.width = `${b.width.toFixed(1)}px`;
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [active]);

  const add = () => {
    basket.add(`euc-${c.id}`, DEFAULT_QTY);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  const ask = waLink(whatsappHref, `${ui.askText} ${basketNames[`euc-${c.id}`]}`);

  return (
    <section id="clones" className={styles.lab} aria-labelledby="lab-title">
      <header className={styles.head}>
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.label}>{head.eyebrow}</span>
        </p>
        <h2 id="lab-title" className={styles.title}>
          {head.lead} <span className={styles.accent}>{head.accent}</span>
        </h2>
      </header>

      {/* Tabs */}
      <div className={styles.tabs} ref={tabsRef} role="tablist" aria-label={head.eyebrow}>
        <span className={styles.tabPill} ref={pillRef} aria-hidden="true" />
        {clones.map((cl, i) => (
          <button
            key={cl.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="clone-panel"
            data-tab={i}
            className={styles.tab}
            onClick={() => {
              setActive(i);
              setAdded(false);
            }}
          >
            {cl.code}
          </button>
        ))}
      </div>

      <div id="clone-panel" role="tabpanel" className={styles.panel}>
        {/* Photo + bada number */}
        <div className={styles.stage}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.photo} src={image.src} alt={image.alt} loading="lazy" decoding="async" />
          <span className={styles.shade} aria-hidden="true" />
          <span key={c.id} className={styles.code} aria-hidden="true">
            {c.code}
          </span>
          <span className={styles.species}>
            <span className={styles.label}>{c.species === "—" ? "Eucalyptus" : c.species}</span>
          </span>
        </div>

        {/* Khaasiyat */}
        <div key={c.id} className={styles.info}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{c.stat.value}</span>
            <span className={styles.statLabel}>{c.stat.label}</span>
          </div>

          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt>{labels.strength}</dt>
              <dd>{c.strength}</dd>
            </div>
            <div className={styles.fact}>
              <dt>{labels.land}</dt>
              <dd>{c.land}</dd>
            </div>
            <div className={styles.fact}>
              <dt>{labels.origin}</dt>
              <dd>{c.origin}</dd>
            </div>
            <div className={styles.fact}>
              <dt>{labels.use}</dt>
              <dd>{common.use}</dd>
            </div>
            <div className={styles.fact}>
              <dt>{labels.harvest}</dt>
              <dd>{common.harvest}*</dd>
            </div>
          </dl>

          <div className={styles.actions}>
            <button type="button" className={styles.add} onClick={add} data-added={added}>
              <span className={styles.label}>{added ? `✓ ${ui.added}` : `+ ${ui.add}`}</span>
            </button>
            <a className={styles.ask} href={ask} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className={styles.askIcon} />
              <span className={styles.label}>{ui.ask}</span>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.compareBar}>
        <button type="button" className={styles.compareBtn} aria-expanded={compare} onClick={() => setCompare((v) => !v)}>
          <span className={styles.label}>{compare ? ui.compareClose : ui.compareOpen}</span>
          <span className={styles.chev} data-open={compare} aria-hidden="true">
            ↓
          </span>
        </button>
      </div>

      {compare ? <CloneCompare clones={clones} labels={labels} active={active} onPick={setActive} /> : null}

      <p className={styles.sources}>{ui.sources}</p>
    </section>
  );
}
