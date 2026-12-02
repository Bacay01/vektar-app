// Store content: staff reviews and layering combos.
//
// SHOW_PLACEHOLDERS: true while collecting content (shows dashed "goes here" boxes).
// Set to false for demos, so empty sections simply disappear.
export const SHOW_PLACEHOLDERS = false;

export const STORE_WHATSAPP = "2340000000000"; // demo number — replace with your own to test

// Reviews, keyed by product slug. Example shape:
// "lattafa-emeer": {
//   verdict: "One or two lines.",
//   longevity: "8+ hours",
//   wearWhen: "Evenings, owambe",
//   tiktok: "https://www.tiktok.com/@yourhandle/video/...",
// },
export const reviews = {};

// Layering combos. `items` are product slugs from lib/products.js.
// Example:
// { id: "musamam-momento", title: "Cause commotion", items: ["lattafa-musamam-black-intense", "lattafa-momento"], tip: "How to layer them." },
export const combos = [];

export function reviewFor(slug) {
  return reviews[slug] ?? null;
}

export function combosFor(slug) {
  return combos.filter((c) => c.items.includes(slug));
}
