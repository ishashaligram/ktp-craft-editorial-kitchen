import type { Product } from "./store";

// ─────────────────────────────────────────────────────────────────
//  LOCAL ASSET IMPORTS — real KTP Craft photography.
//  These files live in src/assets/ — no CDN, no expiry, no broken
//  links. Works identically in VS Code dev server and production.
// ─────────────────────────────────────────────────────────────────
import chocolateSensation from "@/assets/chocolate-sensation.png";
import tiramisu           from "@/assets/tiramisu.png";
import koreanBun          from "@/assets/korean-bun.png";
import bomboloni          from "@/assets/bomboloni.png";
import jarDesserts        from "@/assets/jar-desserts.png";
import mangoCake          from "@/assets/mango-cake.png";
import macarons           from "@/assets/macarons.png";
import cakesDuo           from "@/assets/cakes-duo.png";
import chocolateTexture   from "@/assets/chocolate-texture.png";
import ktpLogo from "@/assets/logo.png";
// ─────────────────────────────────────────────────────────────────
//  IMG map — same API as before so zero changes needed in
//  index.tsx or kitchen.tsx
// ─────────────────────────────────────────────────────────────────
export const IMG = {
  chocolateSensation,
  tiramisu,
  koreanBun,
  bomboloni,
  jarDesserts,
  mangoCake,
  macarons,
  cakesDuo,
  chocolateTexture,
};

// ─────────────────────────────────────────────────────────────────
//  LOGO — keep your own hosted URL or swap with a local import.
//  The Instagram CDN link expires, so replace it with a saved copy
//  once you have it: import ktpLogo from "@/assets/logo.png";
// ─────────────────────────────────────────────────────────────────
export const LOGO = ktpLogo;

// ─────────────────────────────────────────────────────────────────
//  INITIAL PRODUCTS
// ─────────────────────────────────────────────────────────────────
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Chocolate Sensation",
    category: "Cakes",
    description:
      "Single-origin dark chocolate, gold flake, hand-sculpted couverture petals.",
    price: 1850,
    image: IMG.chocolateSensation,
    inStock: true,
  },
  {
    id: "p2",
    name: "Tiramisu Classico",
    category: "Cakes",
    description:
      "Espresso-soaked sponge, mascarpone clouds, fine cocoa dust.",
    price: 1450,
    image: IMG.tiramisu,
    inStock: true,
  },
  {
    id: "p3",
    name: "Alphonso Mango",
    category: "Cakes",
    description: "Seasonal Alphonso, vanilla cream, fresh mango glaze.",
    price: 1650,
    image: IMG.mangoCake,
    inStock: true,
  },
  {
    id: "p4",
    name: "Jar Trilogy",
    category: "Jar Desserts",
    description:
      "A set of three — berry, matcha, blueberry — layered to order.",
    price: 950,
    image: IMG.jarDesserts,
    inStock: true,
  },
  {
    id: "p5",
    name: "Bomboloni",
    category: "Pastries",
    description: "Italian doughnut, hazelnut praline, finished by hand.",
    price: 220,
    image: IMG.bomboloni,
    inStock: true,
  },
  {
    id: "p6",
    name: "Korean Cream Bun",
    category: "Pastries",
    description:
      "Brioche-style bun, garlic butter, herbed cream cheese.",
    price: 180,
    image: IMG.koreanBun,
    inStock: false,
  },
  {
    id: "p7",
    name: "Macaron Petits Fours",
    category: "Petits Fours",
    description: "Box of six — rotating seasonal flavours.",
    price: 780,
    image: IMG.macarons,
    inStock: true,
  },
  {
    id: "p8",
    name: "Berry Cheesecake",
    category: "Cheesecakes",
    description:
      "Cultured cream cheese, almond crust, wild berry compote.",
    price: 1550,
    image: IMG.cakesDuo,
    inStock: true,
  },
];