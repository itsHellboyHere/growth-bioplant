"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import PhoneIcon from "@/components/CallButton/PhoneIcon";
import styles from "./PlantTop.module.css";

/* =========================================================
   Sankhya chuno → "WhatsApp पर रेट पूछें"
   Sandesh pehle se likha: "मुझे यूकेलिप्टस P23 के 1,000 पौधे चाहिए..."
   Phone pe neeche chipki patti bhi isi se (variant="bar")
   ========================================================= */

const PRESETS = [100, 500, 1000, 5000];
const fmt = (n) => Number(n).toLocaleString("en-IN");
const stepOf = (q) => (q >= 1000 ? 500 : q >= 100 ? 100 : 10);

export default function OrderBox({ labels, messages, defaultQty, whatsappHref, phoneHref }) {
  const [qty, setQty] = useState(defaultQty);
  const text = messages.replace("{qty}", fmt(qty));
  const wa = `${whatsappHref}?text=${encodeURIComponent(text)}`;

  return (
    <div className={styles.order}>
      <span className={styles.orderLabel}>{labels.qty}</span>
      <div className={styles.qtyRow}>
        <div className={styles.stepper}>
          <button type="button" className={styles.step} aria-label="−" onClick={() => setQty((q) => Math.max(10, q - stepOf(q - 1)))}>
            −
          </button>
          <span className={styles.qtyValue}>
            {fmt(qty)} <small>{labels.unit}</small>
          </span>
          <button type="button" className={styles.step} aria-label="+" onClick={() => setQty((q) => q + stepOf(q))}>
            +
          </button>
        </div>
        <div className={styles.presets}>
          {PRESETS.map((p) => (
            <button key={p} type="button" className={styles.preset} aria-pressed={qty === p} onClick={() => setQty(p)}>
              {fmt(p)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.orderActions}>
        <a className={styles.wa} href={wa} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className={styles.btnIcon} />
          <span className={styles.label}>{labels.order}</span>
        </a>
        <a className={styles.call} href={phoneHref}>
          <PhoneIcon className={styles.btnIcon} />
          <span className={styles.label}>{labels.call}</span>
        </a>
      </div>
      <p className={styles.rateNote}>{labels.rateNote}</p>
    </div>
  );
}
