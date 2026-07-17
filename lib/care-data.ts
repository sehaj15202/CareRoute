export type Who = "child" | "adult" | "senior";

export type Category =
  | "fever"
  | "injury"
  | "skin"
  | "eye_ear"
  | "urinary"
  | "stomach"
  | "mental"
  | "unsure";

export type Rail = "virtual" | "pharm" | "uc" | "er";

export interface MetaPart {
  text: string;
  bold?: boolean;
  warn?: boolean;
}

export interface CareOption {
  id: string;
  kind: string;
  rail: Rail;
  /** Minutes, hours, or 0 with unit "now" */
  time: number;
  unit: "min" | "hr" | "now";
  name: string;
  meta: MetaPart[];
  cta: string;
  ctaStyle?: "secondary";
  ctaAction: "directions" | "call" | "link" | "hold-spot";
  ctaHref?: string;
  src: string;
}

export const careOptions: Record<string, CareOption> = {
  virtual: {
    id: "virtual",
    kind: "Virtual doctor · OHIP-covered",
    rail: "virtual",
    time: 20,
    unit: "min",
    name: "Partner virtual clinic — Ontario-licensed MDs",
    meta: [
      { text: "Prescriptions sent to your pharmacy · " },
      { text: "open 24/7", bold: true },
      { text: " · free with health card" },
    ],
    cta: "Start virtual visit",
    ctaAction: "link",
    src: "Partner · avg. queue right now",
  },
  pharm: {
    id: "pharm",
    kind: "Pharmacist · no appointment",
    rail: "pharm",
    time: 15,
    unit: "min",
    name: "Shoppers Drug Mart — Main St S (open until 12am)",
    meta: [
      { text: "Ontario pharmacists can " },
      { text: "assess & prescribe", bold: true },
      { text: " for this on the spot · free with health card" },
    ],
    cta: "Get directions",
    ctaAction: "directions",
    src: "Hours phone-verified Tuesday",
  },
  uc: {
    id: "uc",
    kind: "Urgent care centre",
    rail: "uc",
    time: 55,
    unit: "min",
    name: "Peel Memorial — Urgent Care Centre",
    meta: [
      {
        text: "Open 24/7 · treats non-life-threatening illness & injury · X-ray on site · 4.1 km",
      },
    ],
    cta: "Get directions",
    ctaAction: "directions",
    src: "Posted by William Osler Health System",
  },
  wic: {
    id: "wic",
    kind: "Walk-in clinic",
    rail: "uc",
    time: 40,
    unit: "min",
    name: "Queen St. After-Hours Clinic (accepting until 10:30pm)",
    meta: [
      { text: "Confirmed accepting patients tonight", bold: true },
      { text: " · 2.3 km · free with health card" },
    ],
    cta: "Hold my spot",
    ctaAction: "hold-spot",
    src: "Phone-verified today 6:05pm",
  },
  er: {
    id: "er",
    kind: "Emergency department",
    rail: "er",
    time: 3.6,
    unit: "hr",
    name: "Brampton Civic Hospital — ER",
    meta: [
      { text: "Full emergency care, 24/7 · 5.2 km · " },
      { text: "high volume tonight", warn: true },
    ],
    cta: "Get directions",
    ctaStyle: "secondary",
    ctaAction: "directions",
    src: "Posted by William Osler Health System · 15 min ago",
  },
  er2: {
    id: "er2",
    kind: "Emergency department",
    rail: "er",
    time: 2.4,
    unit: "hr",
    name: "Credit Valley Hospital — ER (Mississauga)",
    meta: [
      {
        text: "Full emergency care, 24/7 · 11.8 km · shorter posted wait than Brampton Civic tonight",
      },
    ],
    cta: "Get directions",
    ctaStyle: "secondary",
    ctaAction: "directions",
    src: "Posted by Trillium Health Partners · 15 min ago",
  },
  crisis: {
    id: "crisis",
    kind: "Crisis support · free, 24/7",
    rail: "virtual",
    time: 0,
    unit: "now",
    name: "988 Suicide Crisis Helpline · Peel Crisis Line",
    meta: [
      {
        text: "Talk or text with a trained responder immediately · no wait, no health card needed",
      },
    ],
    cta: "Call 988",
    ctaAction: "call",
    ctaHref: "tel:988",
    src: "Government of Canada service",
  },
  nurse: {
    id: "nurse",
    kind: "Nurse advice line · free, 24/7",
    rail: "virtual",
    time: 10,
    unit: "min",
    name: "Health811 — talk to a registered nurse",
    meta: [
      {
        text: "They'll help you decide the right level of care · free, no health card needed",
      },
    ],
    cta: "Call 811",
    ctaAction: "call",
    ctaHref: "tel:811",
    src: "Government of Ontario service",
  },
};

/** Ranked option ids per category, fastest-safe-first. */
export const routes: Record<Category, string[]> = {
  fever: ["virtual", "wic", "uc", "er"],
  injury: ["uc", "wic", "er2", "er"],
  skin: ["pharm", "virtual", "wic", "uc"],
  eye_ear: ["pharm", "virtual", "wic", "uc"],
  urinary: ["pharm", "virtual", "wic", "uc"],
  stomach: ["virtual", "wic", "uc", "er"],
  mental: ["crisis", "virtual", "er"],
  unsure: ["nurse", "virtual", "wic", "er"],
};

export const categorySubtitles: Record<Category, string> = {
  fever:
    "Most fevers can be assessed without an ER. Ranked fastest-first for tonight:",
  injury:
    "For sprains, cuts and minor breaks, urgent care is usually faster than the ER:",
  skin: "Ontario pharmacists can prescribe for many skin conditions on the spot:",
  eye_ear:
    "Pink eye and ear complaints are often treatable at a pharmacy tonight:",
  urinary:
    "UTIs are one of 22 conditions pharmacists can treat — no appointment needed:",
  stomach:
    "Ranked fastest-first. If there's severe pain or blood, choose the ER:",
  mental: "You're not alone tonight. Immediate support comes first:",
  unsure: "A free nurse line can help you choose in a few minutes:",
};

export const categories: { id: Category; emoji: string; label: string }[] = [
  { id: "fever", emoji: "🌡️", label: "Fever / flu-like" },
  { id: "injury", emoji: "🩹", label: "Cut or injury" },
  { id: "skin", emoji: "🫧", label: "Rash / skin" },
  { id: "eye_ear", emoji: "👁️", label: "Eye or ear" },
  { id: "urinary", emoji: "💧", label: "Urinary" },
  { id: "stomach", emoji: "🤢", label: "Stomach" },
  { id: "mental", emoji: "💭", label: "Mental health" },
  { id: "unsure", emoji: "❓", label: "Not sure" },
];

export const whoChoices: {
  id: Who;
  emoji: string;
  title: string;
  desc: string;
}[] = [
  {
    id: "child",
    emoji: "🧒",
    title: "A child",
    desc: "Under 18 — we'll flag pediatric options",
  },
  { id: "adult", emoji: "🧑", title: "An adult", desc: "Myself or another adult" },
  {
    id: "senior",
    emoji: "👵",
    title: "A senior",
    desc: "We'll note mobility & after-hours access",
  },
];

/** Context-specific note appended to an option's meta for some audiences. */
export function contextNote(who: Who, optionId: string): MetaPart[] {
  if (who === "child" && optionId === "er") {
    return [
      { text: " · " },
      { text: "McMaster Children's (Hamilton)", bold: true },
      { text: " is the nearest pediatric ER" },
    ];
  }
  if (who === "senior" && (optionId === "uc" || optionId === "wic")) {
    return [{ text: " · wheelchair-accessible entrance" }];
  }
  return [];
}
