"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import PhoneIcon from "@/components/CallButton/PhoneIcon";
import PlantSelect from "./PlantSelect";
import PickedPlant from "./PickedPlant";
import { buildMessage, cleanPhone } from "./buildMessage";
import styles from "./ContactSplit.module.css";

// Order form — paudha (dropdown) → sankhya → jagah → naam/phone → WhatsApp.
// Website kuch save nahi karti; sab WhatsApp message mein jaata hai.
export default function OrderForm({ t, groups, advice, states, wa, waBase, phoneHref, phoneDisplay }) {
  const [plant, setPlant] = useState("");
  const [qty, setQty] = useState("");
  const [state, setState] = useState("");
  const [place, setPlace] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);

  const all = groups.flatMap((g) => g.items);
  const picked = all.find((p) => p.slug === plant) || null;
  const phoneClean = cleanPhone(phone);

  const errors = {
    plant: plant ? null : t.errors.plant,
    name: name.trim() ? null : t.errors.name,
    phone: phone.trim() === "" || phoneClean ? null : t.errors.phone,
  };
  const shown = (k) => (tried ? errors[k] : null);

  const onSubmit = (e) => {
    e.preventDefault();
    setTried(true);
    const first = Object.keys(errors).find((k) => errors[k]);
    if (first) {
      document.getElementById(`f-${first}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const msg = buildMessage(wa, {
      plant: picked ? picked.name : advice.name,
      qty: qty.trim(),
      state,
      place,
      name,
      phone: phone.trim() ? phoneClean : "",
      note,
    });
    window.open(`${waBase}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.formHead}>
        <p className={styles.formEyebrow}>
          <span className={styles.formDot} aria-hidden="true" />
          <span className={styles.label}>{t.eyebrow}</span>
        </p>
        <h2 id="order-title" className={styles.formTitle}>
          {t.title}
        </h2>
        <p className={styles.formSub}>{t.sub}</p>
      </div>

      {/* Paudha */}
      <div className={styles.field} id="f-plant">
        <span id="plant-label" className={styles.fieldLabel}>
          {t.plantLabel}
        </span>
        <PlantSelect
          groups={groups}
          advice={advice}
          value={plant}
          onChange={setPlant}
          placeholder={t.plantPlaceholder}
          labelId="plant-label"
          invalid={Boolean(shown("plant"))}
          describedBy={shown("plant") ? "err-plant" : undefined}
        />
        {shown("plant") && (
          <span id="err-plant" className={styles.error} role="alert">
            {shown("plant")}
          </span>
        )}
      </div>

      {picked && <PickedPlant key={picked.slug} plant={picked} t={t} />}

      {/* Sankhya — likho ya jaldi wale chips */}
      <div className={styles.field}>
        <label htmlFor="f-qty" className={styles.fieldLabel}>
          {t.qtyLabel}
        </label>
        <div className={styles.qtyRow}>
          <input
            id="f-qty"
            className={styles.input}
            value={qty}
            onChange={(e) => setQty(e.target.value.replace(/[^\d,]/g, ""))}
            placeholder={t.qtyPlaceholder}
            inputMode="numeric"
          />
          <div className={styles.quick}>
            {t.qtyQuick.map((n) => (
              <button
                key={n}
                type="button"
                className={styles.quickBtn}
                data-on={qty === n}
                aria-pressed={qty === n}
                onClick={() => setQty(n)}
              >
                <span className={styles.label}>{Number(n).toLocaleString("en-IN")}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.row2}>
        <div className={styles.field}>
          <label htmlFor="f-state" className={styles.fieldLabel}>
            {t.stateLabel}
          </label>
          <span className={styles.selectWrap}>
            <select id="f-state" className={styles.input} value={state} onChange={(e) => setState(e.target.value)}>
              <option value="">{t.statePlaceholder}</option>
              {states.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </span>
        </div>
        <div className={styles.field}>
          <label htmlFor="f-place" className={styles.fieldLabel}>
            {t.placeLabel}
          </label>
          <input
            id="f-place"
            className={styles.input}
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            placeholder={t.placePlaceholder}
            autoComplete="address-level2"
          />
        </div>
      </div>

      <div className={styles.row2}>
        <div className={styles.field} id="f-name">
          <label htmlFor="f-name-in" className={styles.fieldLabel}>
            {t.nameLabel}
          </label>
          <input
            id="f-name-in"
            className={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            autoComplete="name"
            aria-invalid={Boolean(shown("name"))}
            aria-describedby={shown("name") ? "err-name" : undefined}
          />
          {shown("name") && (
            <span id="err-name" className={styles.error} role="alert">
              {shown("name")}
            </span>
          )}
        </div>
        <div className={styles.field} id="f-phone">
          <label htmlFor="f-phone-in" className={styles.fieldLabel}>
            {t.phoneLabel}
          </label>
          <input
            id="f-phone-in"
            className={styles.input}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.phonePlaceholder}
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(shown("phone"))}
            aria-describedby={shown("phone") ? "err-phone" : undefined}
          />
          {shown("phone") && (
            <span id="err-phone" className={styles.error} role="alert">
              {shown("phone")}
            </span>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="f-note" className={styles.fieldLabel}>
          {t.noteLabel}
        </label>
        <textarea
          id="f-note"
          className={`${styles.input} ${styles.textarea}`}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t.notePlaceholder}
          rows={3}
        />
      </div>

      <div className={styles.actions}>
        <button type="submit" className={styles.send}>
          <WhatsAppIcon className={styles.btnIcon} />
          <span className={styles.label}>{t.send}</span>
        </button>
        <a className={styles.callLink} href={phoneHref}>
          <PhoneIcon className={styles.btnIconSm} />
          <span className={styles.label}>
            {t.or} · {phoneDisplay}
          </span>
        </a>
      </div>
      <p className={styles.privacy}>{t.privacy}</p>
    </form>
  );
}
