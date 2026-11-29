export function naira(amount) {
  return "₦" + Math.round(amount).toLocaleString("en-NG");
}

export const categoryLabels = {
  designer: "Designer & Niche",
  arabian: "Arabian",
  oils: "Perfume Oils",
  sprays: "Body Sprays",
  home: "Home & Car",
};

const tints = ["#f3ece1", "#efe6e3", "#e9ebe4", "#ece8ef", "#f1e9d8"];

export function tintFor(slug) {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return tints[h % tints.length];
}
