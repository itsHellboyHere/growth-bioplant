// JSON-LD ko page mein <script type="application/ld+json"> ki tarah daalta hai.
// "<" ko escape karte hain taaki data ke andar ka text kabhi script tag tod na sake.
export default function JsonLd({ data }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
