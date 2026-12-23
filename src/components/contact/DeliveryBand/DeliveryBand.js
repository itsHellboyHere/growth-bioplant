import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import PhoneIcon from "@/components/CallButton/PhoneIcon";
import Icon from "@/components/plants/Icon";
import styles from "./DeliveryBand.module.css";

// Delivery + pata — truck-loading ki photo pe gradient; raasta: ज़िला → तहसील → गाँव (bina map embed)
export default function DeliveryBand({ lang, t }) {
  const L = (v) => tr(v, lang);
  return (
    <section className={styles.wrap} aria-labelledby="delivery-title">
      <div className={styles.card}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.img} src={t.image} alt={L(t.imageAlt)} loading="lazy" />
        <span className={styles.shade} aria-hidden="true" />

        <div className={styles.copy}>
          <p className={styles.eyebrow}>{L(t.eyebrow)}</p>
          <h2 id="delivery-title" className={styles.title}>
            {L(t.title)}
          </h2>
          <p className={styles.text}>{L(t.text)}</p>
        </div>

        <div className={styles.side}>
          <ol className={styles.stops}>
            {t.stops.map((s, i) => (
              <li key={s.en} className={styles.stop} data-last={i === t.stops.length - 1}>
                <span className={styles.stopDot} aria-hidden="true" />
                <span className={styles.stopName}>{L(s)}</span>
              </li>
            ))}
          </ol>
          <div className={styles.meta}>
            <p className={styles.metaRow}>
              <Icon name="pin" className={styles.metaIcon} />
              <span>{L(site.contact.address)}</span>
            </p>
            <p className={styles.metaRow}>
              <Icon name="clock" className={styles.metaIcon} />
              <span>
                {L(t.hours)} · {L(site.contact.hours)}
              </span>
            </p>
          </div>
          <a className={styles.call} href={site.contact.phoneHref}>
            <PhoneIcon className={styles.icon} />
            <span className={styles.label}>
              {L(t.call)} · {site.contact.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
