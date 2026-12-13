import { tr } from "@/i18n/config";
import { site } from "@/lib/site";
import { CATEGORIES } from "@/content/plants";

// Paudhe ka data → ek bhasha mein (client components ko seedha strings)
export function localizePlant(p, lang) {
  const t = (v) => tr(v, lang);
  return {
    slug: p.slug,
    cat: p.cat,
    catLabel: t(CATEGORIES[p.cat].label),
    code: p.code || null,
    theme: p.theme,
    image: p.image,
    photo: p.photo || null,
    badge: p.badge ? t(p.badge) : null,
    latin: p.latin,
    name: t(p.name),
    short: t(p.short),
    use: t(p.use),
    harvest: t(p.harvest),
    water: t(p.water),
    soil: t(p.soil),
    spacing: t(p.spacing),
    perAcre: t(p.perAcre),
    form: t(p.form),
    why: (p.why || []).map(t),
    sourced: !!p.sourced,
  };
}

export const waHref = (text) => `${site.contact.whatsappHref}?text=${encodeURIComponent(text)}`;
