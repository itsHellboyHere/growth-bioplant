// WhatsApp link — pehle se likhe sandesh ke saath
export function waLink(href, text) {
  return `${href}?text=${encodeURIComponent(text)}`;
}

// Tokri → sandesh:  • क्लोनल यूकेलिप्टस P23 — 5,000 पौधे
export function basketMessage({ entries, names, unit, hello, ask, totalLabel }) {
  const fmt = (n) => Number(n).toLocaleString("en-IN");
  const lines = entries.map(([id, qty]) => `• ${names[id] || id} — ${fmt(qty)} ${unit}`);
  const total = entries.reduce((s, [, q]) => s + q, 0);
  return [hello, "", ...lines, "", `${totalLabel}: ${fmt(total)} ${unit}`, ask].join("\n");
}
