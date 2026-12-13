"use client";

import { useState } from "react";
import styles from "./PlantTop.module.css";

// Badi photo + chhote thumbnails (agar ek se zyada photo ho)
export default function PlantGallery({ images, name, theme, code }) {
  const [i, setI] = useState(0);
  const cur = images[i];
  return (
    <div className={styles.gallery}>
      <div className={`${styles.main} ${styles[theme]}`} data-kind={cur.kind}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={cur.src} src={cur.src} alt={name} />
        {code ? (
          <span className={styles.code} aria-hidden="true">
            {code}
          </span>
        ) : null}
      </div>
      {images.length > 1 ? (
        <div className={styles.thumbs}>
          {images.map((img, k) => (
            <button
              key={img.src}
              type="button"
              className={`${styles.thumb} ${styles[theme]}`}
              aria-pressed={k === i}
              aria-label={`${name} ${k + 1}`}
              onClick={() => setI(k)}
              data-kind={img.kind}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt="" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
