import Link from "next/link";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import Icon from "../Icon";
import styles from "./ProductCard.module.css";

// E-commerce jaisa product card — poora card detail page ka link, "रेट पूछें" alag (WhatsApp)
export default function ProductCard({ plant, labels }) {
  return (
    <li className={styles.card}>
      <div className={`${styles.media} ${styles[plant.theme]}`}>
        {plant.badge ? (
          <span className={styles.badge}>
            <span className={styles.label}>{plant.badge}</span>
          </span>
        ) : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={plant.image} alt={plant.name} loading="lazy" decoding="async" />
        {plant.code ? (
          <span className={styles.code} aria-hidden="true">
            {plant.code}
          </span>
        ) : null}
      </div>

      <div className={styles.body}>
        <span className={styles.cat}>{plant.catLabel}</span>
        <h3 className={styles.name}>
          <Link href={plant.href} className={styles.link}>
            {plant.name}
          </Link>
        </h3>
        <p className={styles.short}>{plant.short}</p>

        <dl className={styles.facts}>
          <div className={styles.fact}>
            <dt>
              <Icon name="calendar" />
              {labels.factLabels.harvest}
            </dt>
            <dd>{plant.harvest}</dd>
          </div>
          <div className={styles.fact}>
            <dt>
              <Icon name="drop" />
              {labels.factLabels.water}
            </dt>
            <dd>{plant.water}</dd>
          </div>
          <div className={styles.fact}>
            <dt>
              <Icon name="grid" />
              {labels.factLabels.perAcre}
            </dt>
            <dd>{plant.perAcre}</dd>
          </div>
        </dl>

        <div className={styles.foot}>
          <span className={styles.view}>
            {labels.view}
            <Icon name="arrow" />
          </span>
          <a className={styles.ask} href={plant.waHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className={styles.askIcon} />
            <span className={styles.label}>{labels.ask}</span>
          </a>
        </div>
      </div>
    </li>
  );
}
