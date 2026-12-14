// Poore showcase ka scroll (0 → 1) kaise bata hai — ek hi jagah.
// Har layer: [aana shuru, poora aa gaya, jaana shuru, chala gaya]

export const HERO = [0, 0, 0.05, 0.1];
export const REVEAL = [0.1, 0.13, 0.31, 0.35];
export const WORDS = [0.12, 0.29]; // is beech shabd ek-ek karke gehre hote hain

// 4 chapter
export const CHAPTERS = [
  [0.35, 0.5],
  [0.5, 0.65],
  [0.65, 0.8],
  [0.8, 1],
];
export const chapterLayer = ([a, b], last) => [a, a + 0.025, last ? 1.1 : b - 0.025, last ? 1.2 : b];

// Gamle ki pose — x, y (upar), s (size), rx/ry/rz (jhukna/ghoomna, radian)
// Keyframe ke beech smoothstep → har chapter pe gamla thoda "ruk" kar seedha khada hota hai (Klimt jaisa)
export const POSES = [
  [0.0, { x: 0, y: 0, s: 1, rx: 0, ry: 0, rz: 0 }],
  [0.06, { x: 0, y: 0.02, s: 1.04, rx: 0.06, ry: 0.5, rz: -0.12 }],
  [0.2, { x: 0.58, y: 0.04, s: 1.0, rx: 0.1, ry: 1.4, rz: -0.3 }],
  [0.3, { x: 0.58, y: 0.02, s: 1.0, rx: 0.06, ry: 2.0, rz: -0.18 }],
  [0.38, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 3.14, rz: 0 }],
  [0.47, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 3.6, rz: 0 }],
  [0.53, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 4.71, rz: 0 }],
  [0.62, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 5.15, rz: 0 }],
  [0.68, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 6.28, rz: 0 }],
  [0.77, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 6.7, rz: 0 }],
  [0.83, { x: 0, y: -0.02, s: 0.98, rx: 0, ry: 7.85, rz: 0 }],
  [1.0, { x: 0, y: 0, s: 0.98, rx: 0, ry: 8.6, rz: 0 }],
];

// Background ka rang: [scroll, rang] — beech mein ghulta hai
export const heroBg = "#2b1d15";
export const revealBg = "#efe6d8";
export const bgStops = (chapterBgs) => [
  [0, heroBg],
  [0.06, heroBg],
  [0.12, revealBg],
  [0.33, revealBg],
  [0.37, chapterBgs[0]],
  [0.48, chapterBgs[0]],
  [0.52, chapterBgs[1]],
  [0.63, chapterBgs[1]],
  [0.67, chapterBgs[2]],
  [0.78, chapterBgs[2]],
  [0.82, chapterBgs[3]],
  [1, chapterBgs[3]],
];
