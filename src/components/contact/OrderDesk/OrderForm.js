"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import PhoneIcon from "@/components/CallButton/PhoneIcon";
import ChipGroup from "./ChipGroup";
import SlipPreview from "./SlipPreview";
import { buildMessage, cleanPhone } from "./buildMessage";
import styles from "./OrderDesk.module.css";

// Form ki state + parchi + WhatsApp. Website kuch save nahi karti — sab WhatsApp message mein jaata hai.
export default function OrderForm({ text: t, slip, wa, plants, qty, states, waBase, phoneHref, phoneDisplay }) {
  const [plantIds, setPlantIds] = useState([]);
  const [qtyId, setQtyId] = useState("");
  const [state, setState] = useState("");
  const [place, setPlace] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);

  const plantNames = plants.filter((p) => plantIds.includes(p.id)).map((p) => p.label);
  const qtyLabel = qty.find((q) => q.id === qtyId)?.label ?? "";
  const phoneOk = phone.trim() === "" || cleanPhone(phone) !== null;

  const errors = {
    plant: plantIds.length === 0 ? t.errors.plant : null,
    qty: !qtyId ? t.errors.qty : null,
    name: name.trim() === "" ? t.errors.name : null,
    phone: phoneOk ? null : t.errors.phone,
  };
  const shown = (k) => (tried ? errors[k] : null);

  const values = {
    plants: plantNames,
    qty: qtyLabel,
    state,
    place,
    name,
    phone: phone.trim() ? cleanPhone(phone) ?? phone.trim() : "",
    note,
  };

  // Parchi pe dikhane ke liye (jo bhara hai)
  const slipValues = {
    plants: plantNames.join(", "),
    qty: qtyLabel,
    place: [place.trim(), state].filter(Boolean).join(", "),
    name: name.trim(),
    phone: values.phone,
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setTried(true);
    const first = Object.keys(errors).find((k) => errors[k]);
    if (first) {
      document.getElementById(`order-${first}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const url = `${waBase}?text=${encodeURIComponent(buildMessage(wa, values))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={styles.grid}>
      <SlipPreview s={slip} values={slipValues} />

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <div className={styles.formHead}>
          <h2 id="order-title" className={styles.formTitle}>
            {t.title}
          </h2>
          <p className={styles.formSub}>{t.sub}</p>
        </div>

        <div id="order-plant">
          <ChipGroup
            legend={t.plantLabel}
            hint={t.plantHint}
            name="plant"
            options={plants}
            value={plantIds}
            multiple
            onChange={setPlantIds}
            error={shown("plant")}
            errorId="err-plant"
          />
        </div>

        <div id="order-qty">
          <ChipGroup
            legend={t.qtyLabel}
            name="qty"
            options={qty}
            value={qtyId}
            onChange={setQtyId}
            error={shown("qty")}
            errorId="err-qty"
          />
        </div>

        <div className={styles.row2}>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{t.stateLabel}</span>
            <span className={styles.selectWrap}>
              <select className={styles.input} value={state} onChange={(e) => setState(e.target.value)}>
                <option value="">{t.statePlaceholder}</option>
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{t.placeLabel}</span>
            <input
              className={styles.input}
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              placeholder={t.placePlaceholder}
              autoComplete="address-level2"
            />
          </label>
        </div>

        <div className={styles.row2}>
          <label className={styles.field} id="order-name">
            <span className={styles.fieldLabel}>{t.nameLabel}</span>
            <input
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
          </label>
          <label className={styles.field} id="order-phone">
            <span className={styles.fieldLabel}>{t.phoneLabel}</span>
            <input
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
          </label>
        </div>

        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t.noteLabel}</span>
          <textarea
            className={`${styles.input} ${styles.textarea}`}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t.notePlaceholder}
            rows={3}
          />
        </label>

        <div className={styles.actions}>
          <button type="submit" className={styles.send}>
            <WhatsAppIcon className={styles.icon} />
            <span className={styles.label}>{t.send}</span>
          </button>
          <a className={styles.callLink} href={phoneHref}>
            <PhoneIcon className={styles.iconSm} />
            <span className={styles.label}>
              {t.or} · {phoneDisplay}
            </span>
          </a>
        </div>
        <p className={styles.privacy}>{t.privacy}</p>
      </form>
    </div>
  );
}
