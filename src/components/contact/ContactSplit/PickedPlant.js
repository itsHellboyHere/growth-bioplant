import Link from "next/link";
import styles from "./ContactSplit.module.css";

// Chuna hua paudha — photo + naam + kab katega + kitne prati ekad + poori jaankari ka link
export default function PickedPlant({ plant, t }) {
  return (
    <div className={styles.picked}>
      <span className={styles.pickedImg}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={plant.image} alt="" />
      </span>
      <div className={styles.pickedBody}>
        <p className={styles.pickedCat}>{plant.catLabel}</p>
        <p className={styles.pickedName}>{plant.name}</p>
        <dl className={styles.pickedFacts}>
          <div>
            <dt>{t.harvest}</dt>
            <dd>{plant.harvest}</dd>
          </div>
          <div>
            <dt>{t.perAcre}</dt>
            <dd>{plant.perAcre}</dd>
          </div>
        </dl>
        <Link className={styles.pickedLink} href={plant.href}>
          {t.view} →
        </Link>
      </div>
    </div>
  );
}
