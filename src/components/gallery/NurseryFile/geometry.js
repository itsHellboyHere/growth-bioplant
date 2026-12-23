// Nursery File — layout aur motion ka hisaab (DOM nahi).
// 21st.dev ke "Frosted Folder Lookbook" (Kedhareswer Naidu) ka geometry, JS mein.
// Scene upar se dekha gaya table hai: cheezein table par sarakti hain, cover spine par ghoomta hai,
// sab kuch springs par tikta hai. step() springs aage badhata hai, pose() unse positions banata hai.

export const ASPECT = 0.75; // file ki chaudai / unchai
export const SPINE = 0.07; // kapde ki patti (spine) — file ki chaudai ka hissa
export const HINT_H = 26; // neeche "फ़ाइल खोलें" button ki unchai
const PRINT_RATIO = 1.36; // photo card unchai / chaudai

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

// File ke andar rehne wale khaali register ke panne: centre offset, size (file ka hissa) aur kona
export const PAPER = [
  { dx: 0.05, dy: -0.04, w: 0.9, h: 0.955, r: -1.6 },
  { dx: 0.062, dy: 0.004, w: 0.94, h: 0.93, r: 1.1 },
  { dx: 0.055, dy: 0.036, w: 0.86, h: 0.96, r: -0.5 },
];

// Unke upar photos: stack mein har ek ka sideways offset aur kona
const STACK = [
  { dx: -0.02, r: -2.2 },
  { dx: 0.025, r: 1.4 },
  { dx: -0.01, r: -0.8 },
  { dx: 0.015, r: 0.6 },
];
const SPREAD_R = [-3, 1.6, -1.4, 2.8];

export function layoutFor(W, H, n) {
  const compact = W < 700;
  const g = compact ? 16 : W < 1100 ? 40 : 56;
  const vp = compact ? 18 : 28;
  // file stage ke upar aur neeche wale hint ke beech
  const cy = (H - vp - HINT_H) / 2;
  const areaH = cy * 2 - vp * 2;
  // chaudi screen par khula spread + side mein rakhi chimti fit ho; phone par khula cover baayein bahar latakta hai
  const fh = Math.max(
    120,
    Math.round(
      compact
        ? Math.min(areaH / 1.14, (W - g * 2) / 1.1 / ASPECT)
        : Math.min(areaH / 1.3, H * 0.66, (W / 2 - g) / 1.23 / ASPECT),
    ),
  );
  const fw = Math.round(fh * ASPECT);
  const closed = { x: W / 2 - fw / 2, y: cy - fh / 2 };
  // photos ka size file ke andar aur table par ek hi
  const cols = compact ? 2 : Math.max(1, n);
  const rows = Math.ceil(Math.max(1, n) / cols);
  const gap = Math.max(12, Math.round(fw * 0.06));
  // ghoomi hui photo apne box se chaudi hoti hai: uske kone bhi gutter ke andar rakho
  const turn = Math.sin(((compact ? 1.5 : 3) * Math.PI) / 180) * (PRINT_RATIO / 2);
  const pw = Math.floor(
    Math.min(
      (W - g * 2 - gap * (cols - 1)) / (cols + turn * 2),
      fw * 0.66,
      compact ? (fh * 1.1 - gap * (rows - 1)) / rows / PRINT_RATIO : fw,
    ),
  );
  const ph = Math.round(pw * PRINT_RATIO);
  const cards = [];
  for (let i = 0; i < n; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const inRow = Math.min(cols, n - r * cols);
    cards.push({
      x: W / 2 + (c - (inRow - 1) / 2) * (pw + gap),
      y: cy + (r - (rows - 1) / 2) * (ph + gap),
      r: compact ? SPREAD_R[i % 4] * 0.5 : SPREAD_R[i % 4],
    });
  }
  // lakdi ki chimti: file ke kinare par kahan lagi hai, aur nikalne ke baad table par kahan rukti hai
  const bcW = fw * (compact ? 0.24 : 0.27);
  const jaw = { x: closed.x + fw - (bcW * 8) / 120, y: closed.y + fh * 0.415 };
  const hintTop = H - vp - HINT_H;
  const rest = compact
    ? { x: W / 2 + fw * 0.3, y: closed.y + fh + (hintTop - closed.y - fh) * 0.52, r: -16 }
    : { x: jaw.x + fw * 0.43 + bcW * 0.92, y: closed.y + fh * 0.97, r: 18 };
  const via = compact
    ? { x: jaw.x + bcW * 0.55, y: jaw.y + (rest.y - jaw.y) * 0.35 }
    : { x: jaw.x + (rest.x - jaw.x) * 0.85, y: jaw.y };
  return { W, H, compact, g, vp, cy, fw, fh, closed, pw, ph, gap, cards, n, bcW, jaw, rest, via };
}

export function restState(n, open) {
  const v = open ? 1 : 0;
  return {
    cover: v,
    vc: 0,
    clip: v,
    vk: 0,
    prints: Array.from({ length: n }, () => v),
    vp: Array.from({ length: n }, () => 0),
  };
}

// Springs ko ms aage badhao. Kram ghadi se nahi, shart se aata hai:
//   khulna: chimti hatti hai → cover ghoom kar girta hai → photos stack ke upar se nikalti hain
//   band hona: photos neeche se wapas → cover band → chimti wapas
// Sab ruk jaye to true lautata hai.
export function step(S, open, ms) {
  const n = S.prints.length;
  let left = Math.min(ms, 100) / 1000;
  while (left > 1e-6) {
    const dt = Math.min(left, 0.008);
    left -= dt;
    // chimti: critically damped slide
    const clipTo = open || S.cover > 0.02 ? 1 : 0;
    S.vk += ((clipTo - S.clip) * 110 - S.vk * 19) * dt;
    S.clip += S.vk * dt;
    // cover: spine par table se thoda aage tak ghoomta hai, taaki raftaar se gire aur ek-do baar uchhle
    let home = true;
    for (let i = 0; i < n; i++) if (S.prints[i] > 0.06) home = false;
    const coverTo = open ? (S.clip > 0.4 || S.cover > 0.001 ? 1.07 : -0.07) : home ? -0.07 : 1.07;
    S.vc += ((coverTo - S.cover) * 22 - S.vc * 5.4) * dt;
    S.cover += S.vc * dt;
    if (S.cover > 1) {
      S.cover = 1;
      S.vc = S.vc > 0.3 ? -S.vc * 0.3 : 0;
    } else if (S.cover < 0) {
      S.cover = 0;
      S.vc = S.vc < -0.3 ? -S.vc * 0.24 : 0;
    }
    // photos: har ek padosi ke chalne ka intezaar karti hai, fir halki springy kheench se nikalti hai
    for (let i = 0; i < n; i++) {
      const p = S.prints[i];
      const to = open
        ? (S.cover > 0.56 && (i === n - 1 || S.prints[i + 1] > 0.2)) || p > 0.02
          ? 1
          : 0
        : i === 0 || S.prints[i - 1] < 0.8 || p < 0.98
          ? 0
          : 1;
      S.vp[i] += ((to - p) * 90 - S.vp[i] * 15.5) * dt;
      S.prints[i] = p + S.vp[i] * dt;
    }
  }
  const goal = open ? 1 : 0;
  let still = Math.abs(S.clip - goal) < 0.002 && Math.abs(S.vk) < 0.02 && S.cover === goal && S.vc === 0;
  for (let i = 0; i < n; i++) if (Math.abs(S.prints[i] - goal) > 0.002 || Math.abs(S.vp[i]) > 0.02) still = false;
  if (still) {
    S.clip = goal;
    S.vk = 0;
    for (let i = 0; i < n; i++) {
      S.prints[i] = goal;
      S.vp[i] = 0;
    }
  }
  return still;
}

// lift: 0..1 — hover ne band file ke andar photos kitni uthayi
export function pose(L, S, lift) {
  const angle = clamp01(S.cover) * 180;
  const cos = Math.cos((angle * Math.PI) / 180);
  // camera puri file ko beech mein rakhta hai jab cover baayein khulta hai; phone par back cover wahin rehta hai
  const leftEdge = L.compact ? 0 : Math.min(0, SPINE * L.fw + (1 - SPINE) * L.fw * cos);
  const bx = L.W / 2 - (leftEdge + L.fw) / 2;
  const by = L.closed.y;
  const prints = [];
  for (let i = 0; i < L.n; i++) {
    const k = STACK[i % 4];
    const p = S.prints[i];
    const pc = clamp01(p);
    const hx = bx + L.fw * (0.535 + k.dx);
    const hy =
      by + L.fh * (0.04 + i * 0.012) + L.ph / 2 - lift * (1 - clamp01(S.cover * 6)) * (0.06 + 0.012 * i) * L.fh;
    const c = L.cards[i];
    // sarakti photo apni disha ke ulta thoda jhoolti hai aur rukte hue seedhi ho jaati hai
    const swing = Math.max(-5, Math.min(5, S.vp[i] * 1.5)) * (c.x < hx ? 1 : -1);
    prints.push({
      x: hx + (c.x - hx) * p,
      y: hy + (c.y - hy) * p,
      r: k.r + (c.r - k.r) * p + swing * Math.sin(pc * Math.PI),
      p,
    });
  }
  // chimti: jaw se table par rukne ki jagah tak ek curve par, ghoomte hue
  const u = Math.max(0, Math.min(1.02, S.clip));
  const jx = (1 - u) * (1 - u) * L.jaw.x + 2 * (1 - u) * u * L.via.x + u * u * L.rest.x;
  const jy = (1 - u) * (1 - u) * L.jaw.y + 2 * (1 - u) * u * L.via.y + u * u * L.rest.y;
  return {
    bx,
    by,
    angle,
    // 90° par cover kinare se dikhta hai: wahin uska chhapa chehra aur photos ka kram badalta hai
    front: angle < 90,
    // ghoomte gatte par roshni ki chamak
    flash: Math.sin((angle * Math.PI) / 180) * 0.12,
    clip: { x: jx, y: jy, r: L.rest.r * u },
    prints,
  };
}
