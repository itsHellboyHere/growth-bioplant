// Poore showcase ka scroll (0 → 1) kaise bata hai — ek hi jagah.
// Har layer: [aana shuru, poora aa gaya, jaana shuru, chala gaya]

export const HERO = [0, 0, 0.045, 0.09];
export const REVEAL = [0.09, 0.12, 0.28, 0.32];
export const WORDS = [0.11, 0.26]; // is beech shabd ek-ek karke gehre hote hain

// 4 chapter — har ek ko barabar jagah
export const CHAPTERS = [
  [0.32, 0.47],
  [0.47, 0.62],
  [0.62, 0.77],
  [0.77, 0.91],
];
export const chapterLayer = ([a, b]) => [a, a + 0.025, b - 0.025, b];

// Aakhir (0.91 → 0.94): gamla aur pill dheere gayab, rang agle section (ret) mein ghul jaata hai.
// Uske baad salah wala box (ShowcaseAfter) stage ke upar chadh kar aata hai.
export const EXIT = [0.91, 0.94];
export const exitBg = "#fbf6ee";

// Gamle ki pose — x, y (upar), s (size), rx/ry/rz (jhukna/ghoomna, radian)
// Keyframe ke beech smoothstep → har chapter pe gamla thoda "ruk" kar seedha khada hota hai (Klimt jaisa)
export const POSES = [
  [0.0, { x: 0, y: 0, s: 1, rx: 0, ry: 0, rz: 0 }],
  [0.055, { x: 0, y: 0.02, s: 1.04, rx: 0.06, ry: 0.5, rz: -0.12 }],
  [0.18, { x: 0.58, y: 0.04, s: 1.0, rx: 0.1, ry: 1.4, rz: -0.3 }],
  [0.27, { x: 0.58, y: 0.02, s: 1.0, rx: 0.06, ry: 2.0, rz: -0.18 }],
  [0.35, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 3.14, rz: 0 }],
  [0.44, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 3.6, rz: 0 }],
  [0.5, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 4.71, rz: 0 }],
  [0.59, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 5.15, rz: 0 }],
  [0.65, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 6.28, rz: 0 }],
  [0.74, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 6.7, rz: 0 }],
  [0.8, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 7.85, rz: 0 }],
  [0.91, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 8.4, rz: 0 }],
  [0.94, { x: 0, y: 0.06, s: 0.86, rx: 0, ry: 8.9, rz: 0 }],
  [1.0, { x: 0, y: 0.06, s: 0.86, rx: 0, ry: 8.9, rz: 0 }],
];

// Background ka rang: [scroll, rang] — beech mein ghulta hai
export const heroBg = "#2b1d15";
export const revealBg = "#efe6d8";
export const bgStops = (chapterBgs) => [
  [0, heroBg],
  [0.05, heroBg],
  [0.11, revealBg],
  [0.3, revealBg],
  [0.34, chapterBgs[0]],
  [0.45, chapterBgs[0]],
  [0.49, chapterBgs[1]],
  [0.6, chapterBgs[1]],
  [0.64, chapterBgs[2]],
  [0.75, chapterBgs[2]],
  [0.79, chapterBgs[3]],
  [0.91, chapterBgs[3]],
  [0.94, exitBg],
  [1, exitBg],
];
