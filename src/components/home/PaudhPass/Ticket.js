import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import FlapField from "./FlapField";
import Stamp from "./Stamp";
import Barcode from "./Barcode";
import RouteArc from "./RouteArc";
import TicketStub from "./TicketStub";
import styles from "./Ticket.module.css";

// Boarding pass: baayein photo, beech mein FROM → TO + 4 split-flap fields, daayein stub
export default function Ticket({ lang, t }) {
  return (
    <div className={styles.wrap} data-ticket="">
      <div className={styles.ticket}>
        <div className={styles.main}>
          <div className={styles.photo} data-photo="">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.photo.src} alt={tr(t.photo.alt, lang)} loading="lazy" decoding="async" />
          </div>

          <div className={styles.body}>
            <div className={styles.top}>
              <span className={styles.brand}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/mark.png" alt="" width="20" height="20" />
                {site.name}
              </span>
              <span className={styles.kind}>
                <span className={styles.label}>{tr(t.kind, lang)}</span>
              </span>
            </div>

            <div className={styles.route}>
              <div className={styles.place}>
                <span className={styles.code}>{tr(t.from.code, lang)}</span>
                <span className={styles.placeName}>{tr(t.from.name, lang)}</span>
                <span className={styles.placeSub}>{tr(t.from.sub, lang)}</span>
              </div>
              <RouteArc />
              <div className={`${styles.place} ${styles.placeEnd}`}>
                <span className={styles.code}>{tr(t.to.code, lang)}</span>
                <span className={styles.placeName}>{tr(t.to.name, lang)}</span>
                <span className={styles.placeSub}>{tr(t.to.sub, lang)}</span>
              </div>
            </div>

            <div className={styles.fields}>
              {t.fields.map((f, i) => (
                <FlapField key={i} index={i} label={tr(f.label, lang)} roll={tr(f.roll, lang)} />
              ))}
            </div>
          </div>

          <Stamp text={tr(t.stamp, lang)} />
        </div>

        <TicketStub lang={lang} stub={t.stub}>
          <Barcode value={t.stub.number} />
        </TicketStub>
      </div>
    </div>
  );
}
