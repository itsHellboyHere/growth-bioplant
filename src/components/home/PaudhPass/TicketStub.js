import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import WhatsAppIcon from "@/components/Footer/WhatsAppIcon";
import PhoneIcon from "@/components/CallButton/PhoneIcon";
import styles from "./Ticket.module.css";

// Ticket ka stub — dotted line pe fatkar alag hota hai, phir WhatsApp + call aate hain
export default function TicketStub({ lang, stub, children }) {
  return (
    <div className={styles.stub} data-stub="">
      <div className={styles.stubInfo}>
        <div className={styles.stubRow}>
          <span className={styles.fieldLabel}>{tr(stub.passNo, lang)}</span>
          <span className={styles.stubValue}>{stub.number}</span>
        </div>
        <div className={styles.stubRow}>
          <span className={styles.fieldLabel}>{tr(stub.gate, lang)}</span>
          <span className={styles.stubValue}>{tr(stub.gateValue, lang)}</span>
        </div>
      </div>

      <div className={styles.stubAction}>
        <p className={styles.stubNote} data-note="">
          {tr(stub.note, lang)}
        </p>
        <div className={styles.ctas} data-cta="">
          <a className={styles.wa} href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className={styles.ctaIcon} />
            <span className={styles.label}>{tr(stub.whatsapp, lang)}</span>
          </a>
          <a className={styles.call} href={site.contact.phoneHref}>
            <PhoneIcon className={styles.ctaIcon} />
            <span className={styles.label}>{tr(stub.call, lang)}</span>
          </a>
        </div>
      </div>

      {children}
    </div>
  );
}
