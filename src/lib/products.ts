import chocolateSensation from "@/assets/chocolate-sensation.png.asset.json";
import tiramisu from "@/assets/tiramisu.png.asset.json";
import koreanBun from "@/assets/korean-bun.png.asset.json";
import bomboloni from "@/assets/bomboloni.png.asset.json";
import jarDesserts from "@/assets/jar-desserts.png.asset.json";
import mangoCake from "@/assets/mango-cake.png.asset.json";
import macarons from "@/assets/macarons.png.asset.json";
import cakesDuo from "@/assets/cakes-duo.png.asset.json";
import chocolateTexture from "@/assets/chocolate-texture.png.asset.json";
import type { Product } from "./store";

export const IMG = {
  chocolateSensation: chocolateSensation.url,
  tiramisu: tiramisu.url,
  koreanBun: koreanBun.url,
  bomboloni: bomboloni.url,
  jarDesserts: jarDesserts.url,
  mangoCake: mangoCake.url,
  macarons: macarons.url,
  cakesDuo: cakesDuo.url,
  chocolateTexture: chocolateTexture.url,
};

export const LOGO_URL =
  "https://instagram.fbom61-1.fna.fbcdn.net/v/t51.82787-19/586802304_18065321114426045_3157171195743077252_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fbom61-1.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gFQGoDqtqrnPLMfhNDiEHzqmLWXcAbQZaAdzJ5bc4HHPepSzRq4dwGzzUwYCUs7FBDiqEpN57LdRnXOnKqWkl1a&_nc_ohc=gkYzolKPegAQ7kNvwFiuI6I&_nc_gid=MC6xQ2Woxxn4f00EzzCdSg&edm=APoiHPcBAAAA&ccb=7-5&oh=00_Af-0pzjZwnp8NMwnM5ceA2hN9AFymeHgHPr3DrweDqz33w&oe=6A2F2EFB&_nc_sid=22de04";

export const INITIAL_PRODUCTS: Product[] = [
  { id: "p1", name: "Chocolate Sensation", category: "Cakes", description: "Single-origin dark chocolate, gold flake, hand-sculpted couverture petals.", price: 1850, image: IMG.chocolateSensation, inStock: true },
  { id: "p2", name: "Tiramisu Classico", category: "Cakes", description: "Espresso-soaked sponge, mascarpone clouds, fine cocoa dust.", price: 1450, image: IMG.tiramisu, inStock: true },
  { id: "p3", name: "Alphonso Mango", category: "Cakes", description: "Seasonal Alphonso, vanilla cream, fresh mango glaze.", price: 1650, image: IMG.mangoCake, inStock: true },
  { id: "p4", name: "Jar Trilogy", category: "Jar Desserts", description: "A set of three — berry, matcha, blueberry — layered to order.", price: 950, image: IMG.jarDesserts, inStock: true },
  { id: "p5", name: "Bomboloni", category: "Pastries", description: "Italian doughnut, hazelnut praline, finished by hand.", price: 220, image: IMG.bomboloni, inStock: true },
  { id: "p6", name: "Korean Cream Bun", category: "Pastries", description: "Brioche-style bun, garlic butter, herbed cream cheese.", price: 180, image: IMG.koreanBun, inStock: false },
  { id: "p7", name: "Macaron Petits Fours", category: "Petits Fours", description: "Box of six — rotating seasonal flavours.", price: 780, image: IMG.macarons, inStock: true },
  { id: "p8", name: "Berry Cheesecake", category: "Cheesecakes", description: "Cultured cream cheese, almond crust, wild berry compote.", price: 1550, image: IMG.cakesDuo, inStock: true },
];
