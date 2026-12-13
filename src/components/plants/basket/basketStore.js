"use client";

import { useSyncExternalStore } from "react";

/* =========================================================
   पौध टोकरी — chhota sa store (bina library)
   { "euc-p23": 5000, "guava": 200 } · browser mein yaad rehta hai (localStorage)
   Server pe hamesha khaali → hydration mismatch nahi
   ========================================================= */

const KEY = "gb-basket-v1";
const EMPTY = Object.freeze({});
let items = null;
const listeners = new Set();

function load() {
  if (items === null) {
    try {
      const raw = JSON.parse(window.localStorage.getItem(KEY) || "{}");
      items = raw && typeof raw === "object" ? raw : {};
    } catch {
      items = {};
    }
  }
  return items;
}

function save(next) {
  items = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // private mode / storage band — sirf is visit tak yaad rahega
  }
  listeners.forEach((fn) => fn());
}

export const basket = {
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  get: () => load(),
  server: () => EMPTY,
  add(id, qty) {
    const cur = load();
    save({ ...cur, [id]: (cur[id] || 0) + qty });
  },
  set(id, qty) {
    const next = { ...load() };
    if (qty <= 0) delete next[id];
    else next[id] = qty;
    save(next);
  },
  clear() {
    save({});
  },
};

export function useBasket() {
  return useSyncExternalStore(basket.subscribe, basket.get, basket.server);
}

export const fmt = (n) => Number(n).toLocaleString("en-IN");
