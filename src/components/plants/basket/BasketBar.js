"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import { basket, useBasket, fmt } from "./basketStore";
import { basketMessage, waLink } from "./whatsapp";
import styles from "./BasketBar.module.css";

/* =========================================================
   Neeche tairti "पौध टोकरी" — kuch jude tabhi dikhti hai
   Bandh: "3 किस्में · 12,000 पौधे" + WhatsApp pe bhejo
   Khuli: har cheez ki list, sankhya badlo / hatao
   ========================================================= */

export default function BasketBar({ t, names, unit, whatsappHref }) {
  const items = useBasket();
  const [open, setOpen] = useState(false);
  const entries = Object.entries(items).filter(([id]) => names[id]);
  const total = entries.reduce((s, [, q]) => s + q, 0);
  const visible = entries.length > 0;

  const href = waLink(
    whatsappHref,
    basketMessage({ entries, names, unit, hello: t.waHello, ask: t.waAsk, totalLabel: t.total })
  );

  return (
    <aside className={styles.bar} data-visible={visible} data-open={visible && open} aria-label={t.title} aria-hidden={!visible}>
      {visible && open ? (
        <ul className={styles.list}>
          {entries.map(([id, qty]) => (
            <li key={id} className={styles.row}>
              <span className={styles.rowName}>{names[id]}</span>
              <span className={styles.stepper}>
                <button
                  type="button"
                  className={styles.step}
                  onClick={() => basket.set(id, qty - (qty > 100 ? 100 : 10))}
                  aria-label="−"
                >
                  −
                </button>
                <span className={styles.rowQty}>{fmt(qty)}</span>
                <button
                  type="button"
                  className={styles.step}
                  onClick={() => basket.set(id, qty + (qty >= 100 ? 100 : 10))}
                  aria-label="+"
                >
                  +
                </button>
              </span>
              <button type="button" className={styles.remove} onClick={() => basket.set(id, 0)}>
                {t.remove}
              </button>
            </li>
          ))}
          <li className={styles.listFoot}>
            <button type="button" className={styles.clear} onClick={() => basket.clear()}>
              {t.clear}
            </button>
          </li>
        </ul>
      ) : null}

      <div className={styles.main}>
        <button type="button" className={styles.summary} onClick={() => setOpen((o) => !o)} tabIndex={visible ? 0 : -1}>
          <span className={styles.basketIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M4 9h16l-1.6 10.2a2 2 0 0 1-2 1.8H7.6a2 2 0 0 1-2-1.8L4 9Z" />
              <path d="M8.5 9 12 3.5 15.5 9" />
            </svg>
            <span className={styles.badge}>{entries.length}</span>
          </span>
          <span className={styles.summaryText}>
            <span className={styles.summaryTitle}>{t.title}</span>
            <span className={styles.summaryMeta}>
              {entries.length} {t.kinds} · {fmt(total)} {unit}
            </span>
          </span>
          <span className={styles.toggle}>{open ? t.hide : t.view}</span>
        </button>

        <a className={styles.send} href={href} target="_blank" rel="noopener noreferrer" tabIndex={visible ? 0 : -1}>
          <WhatsAppIcon className={styles.sendIcon} />
          <span className={styles.label}>{t.send}</span>
        </a>
      </div>
    </aside>
  );
}
