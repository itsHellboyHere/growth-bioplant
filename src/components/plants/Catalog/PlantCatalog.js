"use client";

import { useState } from "react";
import CategoryPills from "./CategoryPills";
import PlantCard from "./PlantCard";
import PlantSheet from "./PlantSheet";
import styles from "./Catalog.module.css";

/* =========================================================
   Saare paudhe — category pills se filter, card pe "+ जोड़ें" / "विवरण"
   Vivaran → sheet (phone: neeche se, desktop: beech mein)
   ========================================================= */

export default function PlantCatalog({ head, filters, plants, ui, cloneCodes, whatsappHref }) {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null); // { plant, variant }

  const shown = plants.filter((p) => filter === "all" || p.cat === filter);

  return (
    <section id="catalog" className={styles.catalog} aria-labelledby="catalog-title">
      <header className={styles.head}>
        <div className={styles.headText}>
          <p className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" />
            <span className={styles.label}>{head.eyebrow}</span>
          </p>
          <h2 id="catalog-title" className={styles.title}>
            {head.title}
          </h2>
        </div>
        <CategoryPills filters={filters} value={filter} onChange={setFilter} />
      </header>

      <ul className={styles.grid}>
        {shown.map((p) => (
          <PlantCard
            key={p.id}
            plant={p}
            ui={ui}
            cloneCodes={cloneCodes}
            onDetails={(variant) => setOpen({ plant: p, variant })}
          />
        ))}
      </ul>

      {open ? (
        <PlantSheet
          plant={open.plant}
          initialVariant={open.variant}
          ui={ui}
          cloneCodes={cloneCodes}
          whatsappHref={whatsappHref}
          onClose={() => setOpen(null)}
        />
      ) : null}
    </section>
  );
}
