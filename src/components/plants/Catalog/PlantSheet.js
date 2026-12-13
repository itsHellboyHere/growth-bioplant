"use client";

import { useEffect, useState } from "react";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import { basket } from "../basket/basketStore";
import { waLink } from "../basket/whatsapp";
import { basketId, defaultQty } from "./PlantCard";
import CloneChips from "./CloneChips";
import QtyPicker from "./QtyPicker";
import styles from "./Catalog.module.css";

/* =========================================================
   Paudhe ka vivaran — phone pe neeche se uthti sheet, desktop pe beech mein
   Esc / bahar click / ✕ se band · khulte waqt page scroll ruka
   ========================================================= */

export default function PlantSheet({ plant, initialVariant, ui, cloneCodes, whatsappHref, onClose }) {
  const [variant, setVariant] = useState(initialVariant);
  const [qty, setQty] = useState(defaultQty(plant));
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const fullName = plant.variants ? `${plant.name} ${cloneCodes[variant]}` : plant.name;
  const ask = waLink(whatsappHref, `${ui.askText} ${fullName}`);

  const add = () => {
    basket.add(basketId(plant, variant), qty);
    setAdded(true);
    window.setTimeout(onClose, 700);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={`${styles.sheet} ${styles[plant.theme]}`}
        role="dialog"
        aria-modal="true"
        aria-label={fullName}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={styles.grab} aria-hidden="true" />
        <button type="button" className={styles.close} onClick={onClose} aria-label={ui.close}>
          ✕
        </button>

        <div className={styles.sheetMedia}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={plant.image} alt={plant.name} />
        </div>

        <div className={styles.sheetBody}>
          <h3 className={styles.sheetName}>{fullName}</h3>
          <p className={styles.text}>{plant.text}</p>
          <ul className={styles.tags}>
            {plant.tags.map((t) => (
              <li key={t} className={styles.tag}>
                <span className={styles.label}>{t}</span>
              </li>
            ))}
          </ul>

          {plant.variants ? (
            <div className={styles.sheetBlock}>
              <span className={styles.qtyLabel}>{ui.pickClone}</span>
              <CloneChips
                variants={plant.variants}
                cloneCodes={cloneCodes}
                value={variant}
                onChange={setVariant}
                label={ui.pickClone}
              />
            </div>
          ) : null}

          <QtyPicker value={qty} onChange={setQty} label={ui.qty} unit={ui.unit} />

          <div className={styles.sheetActions}>
            <button type="button" className={styles.addBig} onClick={add} data-added={added}>
              <span className={styles.label}>{added ? `✓ ${ui.added}` : `+ ${ui.add}`}</span>
            </button>
            <a className={styles.askBig} href={ask} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className={styles.waIcon} />
              <span className={styles.label}>{ui.ask}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
