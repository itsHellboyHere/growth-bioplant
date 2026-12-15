import JsonLd from "@/components/JsonLd/JsonLd";
import { breadcrumbJsonLd, HOME_CRUMB } from "@/lib/jsonld";
import { NAV_ITEMS } from "@/content/nav";
import { tr } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { CONTACT } from "@/content/contact";
import ContactSplit from "@/components/contact/ContactSplit/ContactSplit";
import OwnerBand from "@/components/contact/OwnerBand/OwnerBand";
import DeliveryBand from "@/components/contact/DeliveryBand/DeliveryBand";
import ContactFaq from "@/components/contact/ContactFaq/ContactFaq";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "/contact", { ...CONTACT.meta, image: "/images/contact/nursery-loading.webp" });
}

// Contact — photo + glass cards | order form (paudhon ka dropdown → WhatsApp) → मालिक → डिलीवरी/पता → सवाल
export default async function Page({ params }) {
  const { lang } = await params;
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd(lang, [
          { name: tr(HOME_CRUMB, lang), path: "/" },
          { name: tr(NAV_ITEMS.find((n) => n.href === "/contact").label, lang), path: "/contact" },
        ])}
      />
      <ContactSplit lang={lang} hero={CONTACT.hero} form={CONTACT.form} wa={CONTACT.wa} states={CONTACT.states} />
      <OwnerBand lang={lang} t={CONTACT.owner} />
      <DeliveryBand lang={lang} t={CONTACT.delivery} />
      <ContactFaq lang={lang} t={CONTACT.faq} />
    </main>
  );
}
