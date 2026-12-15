import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import { ENGAGE } from "@/content/engage";
import { PLANTS } from "@/content/plants";
import WhatsAppFab from "./WhatsAppFab";
import WelcomeModal from "./WelcomeModal";

// Layout mein ek baar: text yahin (server par) chun kar dono client parts ko seedhi strings
export default function Engage({ lang }) {
  const t = (v) => tr(v, lang);
  const f = ENGAGE.fab;
  const w = ENGAGE.welcome;

  const pageNames = Object.fromEntries(Object.entries(f.pages).map(([k, v]) => [k, t(v)]));
  const plantNames = Object.fromEntries(PLANTS.map((p) => [p.slug, t(p.name)]));

  return (
    <>
      <WhatsAppFab
        lang={lang}
        base={site.contact.whatsappHref}
        label={t(f.label)}
        aria={t(f.aria)}
        message={t(f.message)}
        pageNames={pageNames}
        plantNames={plantNames}
      />
      <WelcomeModal
        lang={lang}
        base={site.contact.whatsappHref}
        image={w.image}
        kicker={t(w.kicker)}
        title={t(w.title)}
        text={t(w.text)}
        choices={w.choices.map((c) => ({ id: c.id, label: t(c.label) }))}
        message={t(w.message)}
        browse={t(w.browse)}
        later={t(w.later)}
        close={t(w.close)}
      />
    </>
  );
}
