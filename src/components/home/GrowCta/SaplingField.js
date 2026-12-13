import styles from "./GrowCta.module.css";

/* =========================================================
   Yूकेलिप्टस ke paudhon ki 3 kataarein (SVG, server pe ek baar banti hain)
   Har paudha: patla tana + bhaale jaisi pattiyan, upar ki noke taambai (aage wali kataar)
   --d = kab uge (0–1 scroll ka hissa) — CSS scaleY se zameen se ugta hai
   Random nahi — seed se, taaki server/client same
   ========================================================= */

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const LEAF = "M0 0 C 7 -8 22 -8 32 0 C 22 8 7 8 0 0 Z";

function sapling(rand, x, h, scale, copper) {
  const lean = (rand() - 0.5) * 18;
  const top = { x: x + lean, y: 420 - h };
  const stem = `M${x.toFixed(1)} 420 Q ${(x + lean * 0.2).toFixed(1)} ${(420 - h * 0.5).toFixed(1)} ${top.x.toFixed(1)} ${top.y.toFixed(1)}`;
  const leaves = [];
  const pairs = 6 + Math.floor(rand() * 3);
  for (let k = 0; k < pairs; k++) {
    const t = 0.24 + (k / pairs) * 0.76;
    const px = x + lean * t * t;
    const py = 420 - h * t;
    const len = scale * (0.7 + (1 - t) * 0.55);
    const ang = 28 + rand() * 26;
    const tip = copper && k >= pairs - 3;
    leaves.push({ px, py, len, rot: -ang - (1 - t) * 10, tip });
    leaves.push({ px, py: py + 4, len: len * 0.95, rot: 180 + ang + (1 - t) * 10, tip });
  }
  // sabse upar ki nayi patti
  leaves.push({ px: top.x, py: top.y, len: scale * 0.6, rot: -90 + (rand() - 0.5) * 30, tip: copper });
  return { stem, leaves };
}

export default function SaplingField() {
  const rows = [
    { count: 30, h: [150, 230], scale: 0.62, cls: styles.rowBack, copper: false, d: [0.05, 0.38] },
    { count: 22, h: [200, 300], scale: 0.85, cls: styles.rowMid, copper: false, d: [0.15, 0.5] },
    { count: 14, h: [260, 380], scale: 1.15, cls: styles.rowFront, copper: true, d: [0.28, 0.62] },
  ];
  const rand = rng(2016);

  return (
    <svg className={styles.field} viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {rows.map((row, r) => {
        const gap = 1440 / row.count;
        return (
          <g key={r} className={row.cls}>
            {Array.from({ length: row.count }, (_, i) => {
              const x = gap * i + gap * (0.2 + rand() * 0.6);
              const h = row.h[0] + rand() * (row.h[1] - row.h[0]);
              const d = row.d[0] + rand() * (row.d[1] - row.d[0]);
              const { stem, leaves } = sapling(rand, x, h, row.scale * 27, row.copper);
              return (
                <g key={i} className={styles.plant} style={{ "--d": d.toFixed(3) }}>
                  <path d={stem} className={styles.stem} />
                  {leaves.map((l, k) => (
                    <path
                      key={k}
                      d={LEAF}
                      className={l.tip ? styles.leafTip : styles.leaf}
                      transform={`translate(${l.px.toFixed(1)} ${l.py.toFixed(1)}) rotate(${l.rot.toFixed(1)}) scale(${(l.len / 22).toFixed(3)})`}
                    />
                  ))}
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x="0" y="408" width="1440" height="12" className={styles.ground} />
    </svg>
  );
}
