import { tr, localize } from "@/i18n/config";
import { site } from "@/lib/site";
import { PLANTS, CATEGORIES } from "@/content/plants";
import { localizePlant } from "@/lib/plants";
import HeroPanel from "./HeroPanel";
import OrderForm from "./OrderForm";
import styles from "./ContactSplit.module.css";

// Contact ka pehla screen — baayein photo + glass cards, daayein gradient pe order form
// Plant list asli PLANTS (content/plants.js) se, category ke hisaab se group
export default function ContactSplit({ lang, hero, form, wa, states }) {
  const L = (v) => tr(v, lang);
  const groups = Object.keys(CATEGORIES)
    .map((cat) => ({
      cat,
      label: L(CATEGORIES[cat].label),
      items: PLANTS.filter((p) => p.cat === cat).map((p) => {
        const lp = localizePlant(p, lang);
        return {
          slug: lp.slug,
          name: lp.name,
          short: lp.short,
          image: lp.image,
          badge: lp.badge,
          catLabel: lp.catLabel,
          harvest: lp.harvest,
          perAcre: lp.perAcre,
          href: localize(lang, `/plants/${lp.slug}`),
        };
      }),
    }))
    .filter((g) => g.items.length);

  const formText = {
    ...Object.fromEntries(Object.entries(form).filter(([, v]) => v && typeof v === "object" && "hi" in v).map(([k, v]) => [k, L(v)])),
    qtyQuick: form.qtyQuick,
    errors: Object.fromEntries(Object.entries(form.errors).map(([k, v]) => [k, L(v)])),
  };

  return (
    <section className={styles.split} aria-labelledby="order-title">
      <HeroPanel lang={lang} t={hero} />
      <div className={styles.formSide}>
        <OrderForm
          t={formText}
          groups={groups}
          advice={{ slug: "advice", name: L(form.notSure), short: L(form.notSureSub), image: null }}
          states={states.map(([hi, en]) => (lang === "hi" ? hi : en))}
          wa={Object.fromEntries(Object.entries(wa).map(([k, v]) => [k, L(v)]))}
          waBase={site.contact.whatsappHref}
          phoneHref={site.contact.phoneHref}
          phoneDisplay={site.contact.phoneDisplay}
        />
      </div>
    </section>
  );
}
