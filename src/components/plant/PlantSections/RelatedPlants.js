import Link from "next/link";
import ProductCard from "@/components/plants/PlantBrowser/ProductCard";
import Icon from "@/components/plants/Icon";
import styles from "./PlantSections.module.css";

// "ये पौधे भी देखें" — wahi product card + "सभी पौधे" link
export default function RelatedPlants({ title, plants, labels, backHref, backLabel }) {
  return (
    <section className={styles.section}>
      <div className={styles.relatedHead}>
        <h2 className={styles.h2}>{title}</h2>
        <Link href={backHref} className={styles.back}>
          {backLabel}
          <Icon name="arrow" />
        </Link>
      </div>
      <ul className={styles.related}>
        {plants.map((p) => (
          <ProductCard key={p.slug} plant={p} labels={labels} />
        ))}
      </ul>
    </section>
  );
}
