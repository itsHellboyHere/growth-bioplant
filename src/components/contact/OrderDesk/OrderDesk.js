import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import OrderForm from "./OrderForm";
import styles from "./OrderDesk.module.css";

// "ऑर्डर पर्ची" — baayein live parchi, daayein chips wala form → WhatsApp
// Saara text yahan localize hota hai; form ki state OrderForm (client) mein
export default function OrderDesk({ lang, t, slip, wa, states }) {
  const L = (v) => tr(v, lang);
  const text = {
    title: L(t.title),
    sub: L(t.sub),
    plantLabel: L(t.plantLabel),
    plantHint: L(t.plantHint),
    qtyLabel: L(t.qtyLabel),
    stateLabel: L(t.stateLabel),
    statePlaceholder: L(t.statePlaceholder),
    placeLabel: L(t.placeLabel),
    placePlaceholder: L(t.placePlaceholder),
    nameLabel: L(t.nameLabel),
    namePlaceholder: L(t.namePlaceholder),
    phoneLabel: L(t.phoneLabel),
    phonePlaceholder: L(t.phonePlaceholder),
    noteLabel: L(t.noteLabel),
    notePlaceholder: L(t.notePlaceholder),
    send: L(t.send),
    or: L(t.or),
    privacy: L(t.privacy),
    errors: Object.fromEntries(Object.entries(t.errors).map(([k, v]) => [k, L(v)])),
  };
  const slipText = {
    ...Object.fromEntries(["brand", "from", "to", "empty", "stamp", "foot"].map((k) => [k, L(slip[k])])),
    rows: Object.fromEntries(Object.entries(slip.rows).map(([k, v]) => [k, L(v)])),
  };
  const waText = Object.fromEntries(Object.entries(wa).map(([k, v]) => [k, L(v)]));

  return (
    <section id="order" className={styles.desk} aria-labelledby="order-title">
      <OrderForm
        text={text}
        slip={slipText}
        wa={waText}
        plants={t.plants.map((p) => ({ id: p.id, label: L(p.label) }))}
        qty={t.qty.map((q) => ({ id: q.id, label: L(q.label) }))}
        states={states.map(([hi, en]) => (lang === "hi" ? hi : en))}
        waBase={site.contact.whatsappHref}
        phoneHref={site.contact.phoneHref}
        phoneDisplay={site.contact.phoneDisplay}
      />
    </section>
  );
}
