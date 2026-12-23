import styles from "./GrowShowcase.module.css";

// Bada paragraph — scroll pe shabd ek-ek karke halke se gehre (gamla aage, text peeche)
export default function RevealLayer({ range, eyebrow, text }) {
  const words = text.split(" ");
  return (
    <div className={styles.reveal} data-in={range.join(",")}>
      <p className={styles.revealEyebrow}>{eyebrow}</p>
      <p className={styles.revealText}>
        {words.map((w, i) => (
          <span key={i} data-word="">
            {w}{" "}
          </span>
        ))}
      </p>
    </div>
  );
}
