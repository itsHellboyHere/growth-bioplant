"use client";

import { useRef, useState } from "react";
import Icon from "../Icon";
import GoalCards from "./GoalCards";
import ProductCard from "./ProductCard";
import styles from "./PlantBrowser.module.css";

/* =========================================================
   "आप क्या चाहते हैं?" + tabs (ginti ke saath) + search + product grid
   Goal card dabao → wahi category chun jaati hai aur grid tak scroll
   ========================================================= */

export default function PlantBrowser({ goalsTitle, goals, tabs, plants, labels }) {
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const gridRef = useRef(null);

  const q = query.trim().toLowerCase();
  // Search ho to saari categories mein dhoondho
  const shown = plants.filter(
    (p) =>
      (q || tab === "all" || p.cat === tab) &&
      (!q || `${p.name} ${p.latin} ${p.code || ""} ${p.catLabel}`.toLowerCase().includes(q))
  );

  const pickGoal = (cat) => {
    setTab(cat);
    setQuery("");
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className={styles.browser} aria-labelledby="goals-title">
      <h2 id="goals-title" className={styles.goalsTitle}>
        {goalsTitle}
      </h2>
      <GoalCards goals={goals} active={tab} onPick={pickGoal} />

      <div ref={gridRef} className={styles.toolbar}>
        <div className={styles.tabs} role="tablist">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={styles.tab}
              onClick={() => setTab(t.id)}
            >
              <span className={styles.label}>{t.label}</span>
              <span className={styles.count}>{t.count}</span>
            </button>
          ))}
        </div>

        <label className={styles.search}>
          <Icon name="search" className={styles.searchIcon} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.search}
            aria-label={labels.search}
          />
        </label>
      </div>

      {shown.length ? (
        <ul className={styles.grid}>
          {shown.map((p) => (
            <ProductCard key={p.slug} plant={p} labels={labels} />
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>{labels.empty}</p>
      )}
    </section>
  );
}
