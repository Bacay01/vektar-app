// Her own words go here. Nothing in this file is invented — fill it from her TikTok/notes.
//
// SHOW_PLACEHOLDERS: true while collecting content (shows dashed "goes here" boxes).
// Set to false before showing Vektar, so empty sections simply disappear.
export const SHOW_PLACEHOLDERS = false;

export const STORE_WHATSAPP = "2347034947276"; // from the shopping bag: 0703 494 7276

// Reviews, keyed by product slug. Example shape:
// "lattafa-emeer": {
//   verdict: "One or two lines in her words.",
//   longevity: "8+ hours",
//   wearWhen: "Evenings, owambe",
//   tiktok: "https://www.tiktok.com/@vektarperfumes/video/...",
// },
export const reviews = {};

// Layering combos. `items` are product slugs from lib/products.js.
// Example:
// { id: "musamam-momento", title: "Cause commotion", items: ["lattafa-musamam-black-intense", "lattafa-momento"], tip: "Her advice in her words." },
export const combos = [];

export function reviewFor(slug) {
  return reviews[slug] ?? null;
}

export function combosFor(slug) {
  return combos.filter((c) => c.items.includes(slug));
}
