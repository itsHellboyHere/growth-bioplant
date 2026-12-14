import { pageMetadata } from "@/i18n/seo";
import { CONTACT } from "@/content/contact";
import ContactSplit from "@/components/contact/ContactSplit/ContactSplit";
import OwnerBand from "@/components/contact/OwnerBand/OwnerBand";
import DeliveryBand from "@/components/contact/DeliveryBand/DeliveryBand";
import ContactFaq from "@/components/contact/ContactFaq/ContactFaq";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/contact", CONTACT.meta);
}

// Contact — photo + glass cards | order form (paudhon ka dropdown → WhatsApp) → मालिक → डिलीवरी/पता → सवाल
export default async function Page({ params }) {
  const { lang } = await params;
  return (
    <main>
      <ContactSplit lang={lang} hero={CONTACT.hero} form={CONTACT.form} wa={CONTACT.wa} states={CONTACT.states} />
      <OwnerBand lang={lang} t={CONTACT.owner} />
      <DeliveryBand lang={lang} t={CONTACT.delivery} />
      <ContactFaq lang={lang} t={CONTACT.faq} />
    </main>
  );
}
