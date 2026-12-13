"use client";

import { useState } from "react";
import { basket } from "../basket/basketStore";
import CloneChips from "./CloneChips";
import styles from "./Catalog.module.css";

// Ek paudhe ka card — gradient + transparent photo, tags, "+ जोड़ें" aur "विवरण"
export const basketId = (plant, variant) => (plant.variants ? `${plant.id}-${variant}` : plant.id);
export const defaultQty = (plant) => (plant.cat === "euc" ? 1000 : 100);

export default function PlantCard({ plant, ui, cloneCodes, onDetails }) {
  const [variant, setVariant] = useState(plant.variants ? plant.variants[0] : null);
  const [added, setAdded] = useState(false);

  const add = () => {
    basket.add(basketId(plant, variant), defaultQty(plant));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <li className={`${styles.card} ${styles[plant.theme]}`} data-wide={plant.wide || undefined}>
      <div className={styles.cardText}>
        <h3 className={styles.name}>{plant.name}</h3>
        <p className={styles.text}>{plant.text}</p>
        <ul className={styles.tags}>
          {plant.tags.map((t) => (
            <li key={t} className={styles.tag}>
              <span className={styles.label}>{t}</span>
            </li>
          ))}
        </ul>
        {plant.variants ? (
          <CloneChips
            variants={plant.variants}
            cloneCodes={cloneCodes}
            value={variant}
            onChange={setVariant}
            label={ui.pickClone}
          />
        ) : null}
        <div className={styles.cardActions}>
          <button type="button" className={styles.add} onClick={add} data-added={added}>
            <span className={styles.label}>{added ? `✓ ${ui.added}` : `+ ${ui.add}`}</span>
          </button>
          <button type="button" className={styles.more} onClick={() => onDetails(variant)}>
            <span className={styles.label}>{ui.details}</span>
          </button>
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.img} src={plant.image} alt={plant.name} loading="lazy" decoding="async" />
    </li>
  );
}
