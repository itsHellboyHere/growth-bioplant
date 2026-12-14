// Bhari hui parchi → WhatsApp message (saaf lines, har cheez apni jagah)
export function buildMessage(w, v) {
  const lines = [w.hello];
  if (v.plants.length) lines.push(`• ${w.plant}: ${v.plants.join(", ")}`);
  if (v.qty) lines.push(`• ${w.qty}: ${v.qty}`);
  const place = [v.place.trim(), v.state].filter(Boolean).join(", ");
  if (place) lines.push(`• ${w.place}: ${place}`);
  if (v.name.trim()) lines.push(`• ${w.name}: ${v.name.trim()}`);
  if (v.phone) lines.push(`• ${w.phone}: ${v.phone}`);
  if (v.note.trim()) lines.push(`• ${w.note}: ${v.note.trim()}`);
  lines.push("", w.end);
  return lines.join("\n");
}

// +91 / 0 hata ke 10 ank; galat ho to null
export function cleanPhone(raw) {
  const d = raw.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}
