import { pageMetadata } from "@/i18n/seo";
import { CONTACT } from "@/content/contact";
import ContactHero from "@/components/contact/ContactHero/ContactHero";
import OrderDesk from "@/components/contact/OrderDesk/OrderDesk";
import InfoCards from "@/components/contact/InfoCards/InfoCards";
import RouteMap from "@/components/contact/RouteMap/RouteMap";
import ContactFaq from "@/components/contact/ContactFaq/ContactFaq";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/contact", CONTACT.meta);
}

// Contact — "ऑर्डर डेस्क": heading + मालिक → ऑर्डर पर्ची (WhatsApp) → रास्ते → नर्सरी कहाँ है → सवाल
export default async function Page({ params }) {
  const { lang } = await params;
  return (
    <main>
      <ContactHero lang={lang} t={CONTACT.hero} owner={CONTACT.owner} crumbs={CONTACT.crumbs} />
      <OrderDesk lang={lang} t={CONTACT.desk} slip={CONTACT.slip} wa={CONTACT.wa} states={CONTACT.states} />
      <InfoCards lang={lang} t={CONTACT.info} />
      <RouteMap lang={lang} t={CONTACT.route} />
      <ContactFaq lang={lang} t={CONTACT.faq} />
    </main>
  );
}
