// Vektar Perfumes product catalogue (demo data).
// Prices are whole naira. Images live in /public/products.
// TODO: fill in sizes where the array is empty.

export const products = [
  { slug: "lattafa-asad-polar", name: "Asad Polar", brand: "Lattafa", category: "arabian", price: 40000, sizes: ["100ml"], image: "/products/lattafa-asad-polar.png" },
  { slug: "lattafa-queen-of-roses", name: "Queen of Roses", brand: "Lattafa Pride", category: "arabian", price: 55000, sizes: ["100ml"], image: "/products/lattafa-queen-of-roses.png" },
  { slug: "lattafa-nebras-elixir", name: "Nebras Elixir", brand: "Lattafa Pride", category: "arabian", price: 48000, sizes: ["100ml"], image: "/products/lattafa-nebras-elixir.png" },
  { slug: "lattafa-emeer", name: "Emeer", brand: "Lattafa", category: "arabian", price: 50000, sizes: ["100ml"], image: "/products/lattafa-emeer.png", badge: "Best seller" },
  { slug: "lattafa-nebras", name: "Nebras", brand: "Lattafa Pride", category: "arabian", price: 50000, sizes: ["100ml"], image: "/products/lattafa-nebras.png" },
  { slug: "lattafa-vintage-radio", name: "Vintage Radio", brand: "Lattafa Pride", category: "arabian", price: 50000, sizes: ["100ml"], image: "/products/lattafa-vintage-radio.png" },
  { slug: "armaf-club-de-nuit-intense-man-edt", name: "Club de Nuit Intense Man EDT", brand: "Armaf", category: "arabian", price: 60000, sizes: ["105ml"], image: "/products/armaf-club-de-nuit-intense-man-edt.png" },
  { slug: "essential-parfums-bois-imperial", name: "Bois Impérial", brand: "Essential Parfums", category: "designer", price: 240000, sizes: ["100ml"], image: "/products/essential-parfums-bois-imperial.png", badge: "Best seller" },

  // Sizes still needed:
  { slug: "lattafa-musamam-black-intense", name: "Musamam Black Intense", brand: "Lattafa", category: "arabian", price: 55000, sizes: [], image: "/products/lattafa-musamam-black-intense.png", note: "Pairs well with Momento" },
  { slug: "afnan-supremacy-collectors-edition", name: "Supremacy Collector's Edition", brand: "Afnan", category: "arabian", price: 100000, sizes: [], image: "/products/afnan-supremacy-collectors-edition.png" },
  { slug: "lattafa-perfume-mist", name: "Perfume Mist", brand: "Lattafa", category: "sprays", price: 10000, sizes: [], image: "/products/lattafa-perfume-mist.png" },
];

export const categories = ["designer", "arabian", "oils", "sprays", "home"];

export function getProduct(slug) {
  return products.find((p) => p.slug === slug);
}
