export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: "Payment & billing" | "Shopping & Orders" | "Technical Support";
}

export const faqData: FAQ[] = [
  // ── Technical Support ────────────────────────────────────────────────────
  {
    id: 1,
    question: "Will this fit my car?",
    answer:
      "Every product page states its fitment clearly. Most of the catalog — organizers, mounts, cleaning products, cedarwood diffusers — is universal and fits any vehicle. A few items, like tailored floor mats and rail-mount roof racks, are listed for specific makes. Check the Fitment line on the product page before ordering; if you're unsure, message us on WhatsApp with your car's make and model.",
    category: "Technical Support",
  },
  {
    id: 2,
    question: "How do I install a roof rack or exterior styling piece?",
    answer:
      "Roof racks and spoilers are bolt-on, using factory-matched mounting points — no drilling into the body. LED accent kits are plug-and-play with sealed, weatherproof connectors. Every product page lists the install type under Specifications, and we're happy to walk you through it on WhatsApp if anything's unclear.",
    category: "Technical Support",
  },
  {
    id: 3,
    question: "What warranty comes with each item?",
    answer:
      "Warranty length varies by category — hardware like roof racks and bumper guards typically carry 2–5 years, electronics like dash cams and GPS units 1–2 years, and consumables like wax or tire shine come with a 12-month quality guarantee instead of a mechanical warranty. The exact term is listed on every product page under Specifications.",
    category: "Technical Support",
  },
  {
    id: 4,
    question: "How do I care for interior pieces like seat covers and floor mats?",
    answer:
      "Neoprene seat covers machine-wash cold and air-dry — never tumble dry, since heat can warp the shell. All-weather rubber floor mats just need a hose-down, no soap required. Leather and PU-leather pieces (steering wraps, organizers) should be wiped down and conditioned every few months. Full care instructions are listed on each product page.",
    category: "Technical Support",
  },
  {
    id: 5,
    question: "Are your dash cams and GPS units easy to set up?",
    answer:
      "Yes — the Nightwatch Dash Cam mounts behind the mirror and starts loop recording automatically once powered; the Wayfinder GPS Unit comes with offline maps of Morocco and Europe preloaded, so it works straight out of the box with no data connection required. Both ship with clear setup instructions in the box.",
    category: "Technical Support",
  },

  // ── Shopping & Orders ─────────────────────────────────────────────────────
  {
    id: 6,
    question: "How do I place an order?",
    answer:
      "Add what you need to the cart, fill in your name, phone number, city, and address, then confirm your order. We'll reach out on WhatsApp within 24 hours to confirm availability, arrange delivery, and answer any last questions — no account required.",
    category: "Shopping & Orders",
  },
  {
    id: 7,
    question: "Do you deliver across Morocco?",
    answer:
      "Yes. We deliver to all major cities and regions across Morocco. Delivery costs 200 MAD, or is free above 6,000 MAD, calculated automatically at checkout.",
    category: "Shopping & Orders",
  },
  {
    id: 8,
    question: "Can I track my order after it's confirmed?",
    answer:
      "Once your order ships, we send you the carrier tracking number via WhatsApp. Most in-stock items ship within 24–48 hours of confirmation.",
    category: "Shopping & Orders",
  },
  {
    id: 9,
    question: "What if my order arrives damaged?",
    answer:
      "We pack every order securely, but if something arrives damaged, photograph it immediately and send us the photos via WhatsApp or email within 48 hours of delivery. We'll arrange a replacement or full refund — no questions asked.",
    category: "Shopping & Orders",
  },
  {
    id: 10,
    question: "Can I cancel or change my order?",
    answer:
      "You can cancel or modify your order free of charge any time before it ships — usually within 24 hours of confirmation. Contact us as early as possible and we'll do our best to accommodate changes.",
    category: "Shopping & Orders",
  },

  // ── Payment & Billing ─────────────────────────────────────────────────────
  {
    id: 11,
    question: "What payment methods do you accept?",
    answer:
      "We currently accept Cash on Delivery (pay when your order arrives) and orders via WhatsApp with payment arranged directly with our team. Online card payment will be available soon.",
    category: "Payment & billing",
  },
  {
    id: 12,
    question: "Is Cash on Delivery available everywhere in Morocco?",
    answer:
      "Yes. Cash on Delivery is available across all major Moroccan cities. For some remote locations the carrier may require a small advance — our team will notify you in advance if that applies to your area.",
    category: "Payment & billing",
  },
  {
    id: 13,
    question: "Are there any hidden fees?",
    answer:
      "No. The price you see on the product page is the price you pay. The only additional cost is delivery — 200 MAD, or free above 6,000 MAD — shown clearly in your cart before you confirm.",
    category: "Payment & billing",
  },
  {
    id: 14,
    question: "What is your return and refund policy?",
    answer:
      "We offer a 7-day return window from delivery. If an item isn't right for your car, contact us within 7 days and we'll arrange a collection and full refund. The item must be unused and in its original packaging. See our full Refund Policy for details.",
    category: "Payment & billing",
  },
  {
    id: 15,
    question: "Can I get an invoice for my order?",
    answer:
      "Yes. After your order is confirmed, ask us for an invoice via WhatsApp or email and we'll send one to you within 24 hours.",
    category: "Payment & billing",
  },
];
