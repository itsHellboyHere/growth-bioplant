import styles from "./GrowCta.module.css";

// Subah se pehle ke jugnu — halke timtimaate (CSS animation), seed se jagah tay
const SPOTS = Array.from({ length: 18 }, (_, i) => {
  const a = Math.sin(i * 12.9898) * 43758.5453;
  const b = Math.sin(i * 78.233) * 12345.6789;
  const fx = a - Math.floor(a);
  const fy = b - Math.floor(b);
  return { left: 4 + fx * 92, top: 38 + fy * 40, delay: (i * 0.37) % 4, dur: 3 + ((i * 7) % 5) * 0.6 };
});

export default function Fireflies() {
  return (
    <div className={styles.flies} aria-hidden="true">
      {SPOTS.map((s, i) => (
        <span
          key={i}
          className={styles.fly}
          style={{
            left: `${s.left.toFixed(1)}%`,
            top: `${s.top.toFixed(1)}%`,
            animationDelay: `${s.delay.toFixed(2)}s`,
            animationDuration: `${s.dur.toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  );
}
