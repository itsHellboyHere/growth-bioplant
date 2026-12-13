import Link from "next/link";
import { localize } from "@/i18n/config";
import { site } from "@/lib/site";
import Icon from "@/components/plants/Icon";
import PlantGallery from "./PlantGallery";
import OrderBox from "./OrderBox";
import styles from "./PlantTop.module.css";

// Detail page ka upar wala hissa — baayein photo, daayein naam, mukhya tathya, sankhya + WhatsApp
export default function PlantTop({ lang, plant, L, crumbs, orderMessage, trust }) {
  const images = [{ src: plant.image, kind: "cutout" }];
  if (plant.photo) images.push({ src: plant.photo, kind: "photo" });

  const keyFacts = [
    { icon: "calendar", label: L.specLabels.harvest, value: plant.harvest },
    { icon: "drop", label: L.specLabels.water, value: plant.water },
    { icon: "grid", label: L.specLabels.perAcre, value: plant.perAcre },
    { icon: "land", label: L.specLabels.soil, value: plant.soil },
  ];

  return (
    <section className={styles.top}>
      <nav className={styles.crumbs} aria-label="Breadcrumb">
        <Link href={localize(lang, "/")}>{crumbs.home}</Link>
        <span aria-hidden="true">/</span>
        <Link href={localize(lang, "/plants")}>{crumbs.plants}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{plant.name}</span>
      </nav>

      <div className={styles.grid}>
        <PlantGallery images={images} name={plant.name} theme={plant.theme} code={plant.code} />

        <div className={styles.info}>
          <div className={styles.titleBlock}>
            <span className={styles.cat}>{plant.catLabel}</span>
            <h1 className={styles.name}>{plant.name}</h1>
            <span className={styles.latin}>{plant.latin}</span>
            {plant.badge ? (
              <span className={styles.badge}>
                <span className={styles.label}>{plant.badge}</span>
              </span>
            ) : null}
            <p className={styles.short}>{plant.short}</p>
          </div>

          <dl className={styles.keyFacts}>
            {keyFacts.map((f) => (
              <div key={f.icon} className={styles.keyFact}>
                <dt>
                  <Icon name={f.icon} />
                  {f.label}
                </dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <OrderBox
            labels={{ qty: L.qty, unit: L.unit, order: L.order, call: L.call, rateNote: L.rateNote }}
            messages={orderMessage}
            defaultQty={plant.cat === "euc" ? 1000 : 100}
            whatsappHref={site.contact.whatsappHref}
            phoneHref={site.contact.phoneHref}
          />

          <ul className={styles.trust}>
            {trust.map((t) => (
              <li key={t}>
                <Icon name="check" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
