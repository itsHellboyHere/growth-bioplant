import Icon from "../Icon";
import styles from "./PlantBrowser.module.css";

// "आप क्या चाहते हैं?" — 3 bade card, aam bhasha mein
export default function GoalCards({ goals, active, onPick }) {
  return (
    <div className={styles.goals}>
      {goals.map((g) => (
        <button
          key={g.cat}
          type="button"
          className={styles.goal}
          data-cat={g.cat}
          aria-pressed={active === g.cat}
          onClick={() => onPick(g.cat)}
        >
          <span className={styles.goalIcon}>
            <Icon name={g.icon} />
          </span>
          <span className={styles.goalText}>
            <span className={styles.goalTitle}>{g.title}</span>
            <span className={styles.goalMeta}>
              <span className={styles.goalTime}>{g.time}</span>
              <span className={styles.goalPlant}>{g.plant}</span>
            </span>
          </span>
          <Icon name="arrow" className={styles.goalArrow} />
        </button>
      ))}
    </div>
  );
}
