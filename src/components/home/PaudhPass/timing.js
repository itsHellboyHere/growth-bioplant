// Scroll timing (0 → 1 = poora chipka hua hissa). Kuch jaldi/der chahiye to yahin badlo.
export const PASS_TIMING = {
  ticketIn: [0, 0.12], // ticket neeche se ghoomti hui aati hai
  route: [0.1, 0.32], // FROM → TO raasta banta hai, paudha udta hai
  photo: [0.16, 0.3], // ticket mein paudhe ki photo khulti hai
  fieldsStart: 0.3, // pehla split-flap
  fieldGap: 0.07, // har agla field thoda baad
  fieldDur: 0.1,
  stamp: [0.66, 0.72], // mohar girti hai
  pnr: [0.68, 0.74], // barcode + pass number
  tear: [0.76, 0.86], // stub fatta hai
  cta: [0.84, 0.92], // WhatsApp / call
  rail: [0.08, 0.9], // station patti
};
